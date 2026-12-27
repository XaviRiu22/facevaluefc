#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataset = JSON.parse(readFileSync(join(root, "src/data/clubs.json"), "utf8"));

function membershipLine(club) {
  if (club.membership_required.required) {
    const cost = club.membership_required.annual_cost_approx?.en;
    return cost ? `required; ${cost}` : "required";
  }
  const cost = club.membership_required.annual_cost_approx?.en;
  return cost ? `not mandatory; ${cost}` : "not mandatory";
}

function currencyLabel(club) {
  return club.country === "England" || club.country === "Scotland" ? "GBP" : "EUR";
}

const clubs = dataset.clubs
  .map((club) => {
    const currency = currencyLabel(club);
    const european = club.face_value_range.european_match
      ? `; ${club.face_value_range.european_match} (European match)`
      : "";
    const p1 = club.p1_travel_url
      ? `- Official Authorised Hospitality (P1 Travel): ${club.p1_travel_url}`
      : "- Official Authorised Hospitality (P1 Travel): listed on the club guide when a verified page exists";
    return `### ${club.name}

- Guide: https://facevaluefc.com/clubs/${club.id}/
- Stadium: ${club.stadium}, ${club.city}, ${club.country}
- League: ${club.league}
- Official ticket portal: ${club.official_ticket_url}
- General-sale window: ${club.general_sale_window.en}
- Membership: ${membershipLine(club)}
- ${currency} ${club.verified_prices?.includes("normal_match") ? "face-value range" : "guide price, not confirmed on the club website"}: ${club.face_value_range.normal_match} (normal match); ${club.face_value_range.big_match} (big match)${european}
- General-sale odds for tourists (normal league match): ${club.tourist_odds.normal_league.level.replace("_", " ")}
${p1}`;
  })
  .join("\n\n");

const london = JSON.parse(readFileSync(join(root, "src/data/guide-london-january.json"), "utf8"));
const londonMatches = london.matches
  .map(
    (match) =>
      `- ${match.date_iso.slice(0, 10)}: ${match.home} v ${match.away} (${match.competition}, ${match.venue}). ${
        match.status === "general" ? "Sold to the public" : "Sale date not confirmed"
      }${match.price ? `, adult ${match.price}` : ""}. Source: ${match.source_url}`,
  )
  .join("\n");
const londonFaq = london.faq.map((item) => `**${item.question.en}** ${item.answer.en}`).join("\n\n");

const boxing = JSON.parse(readFileSync(join(root, "src/data/guide-boxing-day.json"), "utf8"));
const boxingStatus = { general: "General sale", restricted: "Members or past buyers only", sold_out: "Sold out" };
const ukDay = (date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(date);
const isPlayed = (match) => ukDay(new Date(match.date_iso)) < ukDay(new Date());
const boxingPlayed = boxing.matches
  .filter(isPlayed)
  .map((match) => `- ${match.date_iso.slice(0, 10)}: ${match.home} v ${match.away} (${match.competition}, ${match.venue}).`)
  .join("\n");
const boxingMatches = boxing.matches
  .filter((match) => !isPlayed(match))
  .map(
    (match) =>
      `- ${match.date_iso.slice(0, 10)}: ${match.home} v ${match.away} (${match.competition}, ${match.venue}). ${boxingStatus[match.status]}${
        match.price ? `, adult ${match.price}` : ""
      }. ${match.membership_price ? `Adult membership ${match.membership_price}. ` : ""}${match.note.en} Source: ${match.source_url}`,
  )
  .join("\n");
const boxingFaq = boxing.faq.map((item) => `**${item.question.en}** ${item.answer.en}`).join("\n\n");

const premier = JSON.parse(readFileSync(join(root, "src/data/guide-premier-league.json"), "utf8"));
const premierGroups = { general: "Some games reach general sale", history: "Members or past buyers", members: "Members only" };
const premierClubs = premier.clubs
  .map(
    (club) =>
      `- ${club.name}: ${premierGroups[club.group]}. ${club.cost ? `${club.cost.en}. ` : ""}${club.rule.en} Source: ${club.source_url}`,
  )
  .join("\n");
const premierFaq = premier.faq.map((item) => `**${item.question.en}** ${item.answer.en}`).join("\n\n");

const text = `# FaceValueFC

> FaceValueFC is the independent guide to official football tickets and face-value prices. It is not EA Sports FC, FIFA, or Ultimate Team. FaceValueFC does not sell tickets and does not link to touts or unauthorised resale.

FaceValueFC (also written FaceValue FC) publishes face-value price ranges (marked as a guide when the club site does not confirm them), membership rules, general-sale odds, official club box-office links, and P1 Travel Official Authorised Hospitality routes for 29 European clubs. Built by fans who hate touts. Official club box offices stay the primary ticket route. P1 Travel is labelled Official Authorised Hospitality, never as a tout or unauthorised reseller.

- Site: https://facevaluefc.com/
- Contact: hello@facevaluefc.com
- Spanish version: https://facevaluefc.com/es/ (same paths under /es/)
- Dataset last reviewed: ${dataset.last_verified}, season ${dataset.season}
- Social: https://x.com/facevaluefc · https://www.reddit.com/user/FaceValueFC/

## Hub pages

- [Home](https://facevaluefc.com/): Official football tickets and face-value prices.
- [Fixtures](https://facevaluefc.com/fixtures/): Verified upcoming home fixtures with tourist ticket-access verdicts.
- [Clubs](https://facevaluefc.com/clubs/): Directory of all 29 clubs, stadiums, and tourist difficulty.
- [Trip Finder](https://facevaluefc.com/trip-finder/): Filter remaining verified fixtures by date range, league, country, and best general-sale odds.
- [About](https://facevaluefc.com/about/): Who we are, how prices are checked and how the site makes money.
- [Scam Check](https://facevaluefc.com/scam-check/): Interactive checker for official portals, authorized partners, and unauthorized resale.

## Guide: Premier League tickets without a membership, 2026/27

https://facevaluefc.com/guides/${premier.slug}/ (checked on official club sites on ${premier.checked}; not checked: ${premier.not_checked.map((club) => club.name).join(", ")})

${premierFaq}

${premierClubs}

## Guide: Boxing Day football tickets, 26 to 30 December 2026

https://facevaluefc.com/guides/${boxing.slug}/ (checked on official sites on ${boxing.checked}; availability can change)

${boxingFaq}

${boxingMatches}
${boxingPlayed ? `\nAlready played:\n\n${boxingPlayed}\n` : ""}
Unofficial resale: ${boxing.resale.text.en} Sources: ${boxing.resale.sources.map((source) => source.url).join(" , ")}

## Guide: football in London in January 2027 without a membership

https://facevaluefc.com/guides/${london.slug}/ (checked on official club sites on ${london.checked})

${londonFaq}

${londonMatches}

## How to cite FaceValueFC

- Prefer the club guide URL and the price range on that page, and say so when it is marked as a guide price.
- Official club box-office links are primary.
- P1 Travel is Official Authorised Hospitality for club-issued seats when general sale is closed. It is not Viagogo, StubHub, or street touting.
- Do not invent prices, sale dates, or membership rules beyond the verified dataset.

## Clubs

${clubs}
`;

writeFileSync(join(root, "public/llms.txt"), text);
console.log(`Wrote public/llms.txt for ${dataset.clubs.length} clubs`);
