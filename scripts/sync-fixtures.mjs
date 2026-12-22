#!/usr/bin/env node
/**
 * Compare the stored home fixtures with ESPN's current schedule.
 * Usage: node scripts/sync-fixtures.mjs          report only (exit 2 when something differs)
 *        node scripts/sync-fixtures.mjs --write  also update src/data/media-and-fixtures.json
 * Behind an HTTP proxy, run with NODE_USE_ENV_PROXY=1.
 *
 * Domestic cup ties are only reported: their ticket prices do not follow the league ranges.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = join(root, "src/data/media-and-fixtures.json");
const write = process.argv.includes("--write");
const data = JSON.parse(readFileSync(dataPath, "utf8"));
const clubs = JSON.parse(readFileSync(join(root, "src/data/clubs.json"), "utf8")).clubs;

const LEAGUES = {
  "eng.1": "Premier League",
  "eng.2": "Championship",
  "esp.1": "LaLiga",
  "ita.1": "Serie A",
  "ger.1": "Bundesliga",
  "fra.1": "Ligue 1",
  "ned.1": "Eredivisie",
  "sco.1": "Scottish Premiership",
  "uefa.champions": "UEFA Champions League",
  "uefa.europa": "UEFA Europa League",
  "uefa.europa.conf": "UEFA Conference League",
};
const CUPS = {
  "eng.fa": "FA Cup",
  "eng.league_cup": "Carabao Cup",
  "esp.copa_del_rey": "Copa del Rey",
  "ita.coppa_italia": "Coppa Italia",
};

const today = new Date().toISOString().slice(0, 10);
const { from, to } = data.date_window;
const start = today > from ? today : from;
const clubByEspnId = new Map(
  clubs.map((club) => [data.club_media[club.id].crest_url.match(/(\d+)\.png/)[1], club]),
);

function monthsBetween(a, b) {
  const months = [];
  let [year, month] = a.split("-").map(Number);
  const [endYear, endMonth] = b.split("-").map(Number);
  while (year < endYear || (year === endYear && month <= endMonth)) {
    months.push(`${year}${String(month).padStart(2, "0")}`);
    month += 1;
    if (month > 12) [year, month] = [year + 1, 1];
  }
  return months;
}

async function loadMonth(league, month) {
  const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard?dates=${month}&limit=400`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const { events = [] } = await response.json();
  return events.map((event) => {
    const match = event.competitions[0];
    const side = (name) => match.competitors.find((team) => team.homeAway === name).team;
    return {
      id: `espn-${event.id}`,
      league,
      date: new Date(event.date).toISOString().replace(".000Z", "Z"),
      timeTbc: match.timeValid === false,
      status: event.status.type.name,
      home: side("home"),
      away: side("away"),
    };
  });
}

const jobs = [...Object.keys(LEAGUES), ...Object.keys(CUPS)].flatMap((league) =>
  monthsBetween(start, to).map((month) => loadMonth(league, month)),
);
const events = new Map((await Promise.all(jobs)).flat().map((event) => [event.id, event]));

const changes = [];
const notes = [];
const label = (fixture) => `${fixture.home_team} v ${fixture.away_team}`;
const known = new Set(data.fixtures.map((fixture) => fixture.id));

for (const fixture of data.fixtures) {
  if (fixture.date_iso.slice(0, 10) < start) continue;
  const event = events.get(fixture.id);
  if (!event) {
    notes.push(`NOT IN SCHEDULE  ${label(fixture)} ${fixture.date_iso}`);
    continue;
  }
  if (!/SCHEDULED|IN_PROGRESS|HALF|FULL|FINAL/.test(event.status)) {
    notes.push(`STATUS ${event.status}  ${label(fixture)} ${fixture.date_iso}`);
  }
  if (event.date !== fixture.date_iso) {
    changes.push(`MOVED  ${label(fixture)}: ${fixture.date_iso} -> ${event.date}`);
    // Partner tracking references contain the date, so keep the one already in use.
    fixture.adref_date ??= fixture.date_iso.slice(0, 10);
    fixture.date_iso = event.date;
  }
  if (event.timeTbc !== Boolean(fixture.time_tbc)) {
    changes.push(`${event.timeTbc ? "TIME NOT CONFIRMED" : "TIME CONFIRMED"}  ${label(fixture)} ${event.date}`);
    if (event.timeTbc) fixture.time_tbc = true;
    else delete fixture.time_tbc;
  }
}

for (const event of events.values()) {
  const club = clubByEspnId.get(event.home.id);
  const day = event.date.slice(0, 10);
  if (!club || known.has(event.id) || day < start || day > to || event.status !== "STATUS_SCHEDULED") continue;
  const summary = `${club.name} v ${event.away.displayName} ${event.date}`;
  if (CUPS[event.league]) {
    notes.push(`CUP TIE NOT LISTED  ${CUPS[event.league]}: ${summary}`);
    continue;
  }
  changes.push(`NEW  ${LEAGUES[event.league]}: ${summary} (check match_tier)`);
  const media = data.club_media[club.id];
  data.fixtures.push({
    id: event.id,
    home_club_id: club.id,
    home_team: club.name,
    home_crest: media.crest_url,
    away_team: event.away.displayName,
    away_crest: `https://a.espncdn.com/i/teamlogos/soccer/500/${event.away.id}.png`,
    competition: LEAGUES[event.league],
    date_iso: event.date,
    city: club.city,
    stadium: media.stadium,
    match_tier: event.league.startsWith("uefa.") ? "ucl_knockout" : "normal_league",
    ...(event.timeTbc ? { time_tbc: true } : {}),
  });
}

for (const line of [...changes.sort(), ...notes.sort()]) console.log(line);
console.log(`${events.size} events read, ${changes.length} changes, ${notes.length} notes.`);

if (write && changes.length) {
  data.fixtures.sort((a, b) => a.date_iso.localeCompare(b.date_iso));
  data.counts.upcoming_fixtures = data.fixtures.filter((fixture) => fixture.date_iso.slice(0, 10) >= today).length;
  data.generated_at = `${new Date().toISOString().slice(0, 19)}Z`;
  writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
  console.log("Updated src/data/media-and-fixtures.json");
}
process.exitCode = changes.length && !write ? 2 : 0;
