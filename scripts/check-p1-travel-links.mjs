#!/usr/bin/env node
/**
 * Verify every P1 Travel affiliate link in the static export.
 * Usage: node scripts/check-p1-travel-links.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const clubs = require("../src/data/clubs.json").clubs;
const events = require("../src/data/p1-travel-events.json").events;
const OUT_DIR = join(process.cwd(), "out");
const CAMREF = "1100l6BcuN";
const LINK_RE = /https:\/\/p1travel\.prf\.hn\/click\/camref:[^"'\\\s>]+/g;

const allowedDestinations = new Set([
  "https://www.p1travel.com/en/football",
  "https://www.p1travel.com/es",
]);
for (const club of clubs) {
  if (club.p1_travel_url) allowedDestinations.add(club.p1_travel_url);
  if (club.p1_travel_url_es) allowedDestinations.add(club.p1_travel_url_es);
}
for (const event of Object.values(events)) {
  allowedDestinations.add(event.en);
  allowedDestinations.add(event.es);
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (path.endsWith(".html") || path.endsWith(".js") || path.endsWith(".txt")) files.push(path);
  }
  return files;
}

function parseLink(raw) {
  const decoded = raw.replace(/&amp;/g, "&");
  const match = decoded.match(
    /^https:\/\/p1travel\.prf\.hn\/click\/camref:([^/]+)\/ar:([^/]+)\/destination:(.+)$/,
  );
  if (!match) return { ok: false, error: "malformed tracking URL", raw: decoded };
  const [, camref, adref, encodedDestination] = match;
  let destination;
  try {
    destination = decodeURIComponent(encodedDestination);
  } catch {
    return { ok: false, error: "destination is not valid URL encoding", raw: decoded };
  }
  if (camref !== CAMREF) return { ok: false, error: `unexpected camref ${camref}`, raw: decoded };
  if (!/^[A-Za-z0-9_]+$/.test(adref)) return { ok: false, error: `invalid adref ${adref}`, raw: decoded };
  if (encodedDestination === destination) {
    return { ok: false, error: "destination is not URL-encoded", raw: decoded };
  }
  if (!destination.startsWith("https://www.p1travel.com/")) {
    return { ok: false, error: `destination is not a p1travel.com URL: ${destination}`, raw: decoded };
  }
  if (!allowedDestinations.has(destination)) {
    return { ok: false, error: `destination is not in the verified allowlist: ${destination}`, raw: decoded };
  }
  return { ok: true, camref, adref, destination, raw: decoded };
}

const files = walk(OUT_DIR);
const links = [];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const found = text.match(LINK_RE) ?? [];
  for (const raw of found) links.push({ file, raw });
}

if (links.length === 0) {
  console.error("No P1 Travel affiliate links found in out/.");
  process.exit(1);
}

const errors = [];
const adrefs = new Map();
const destinations = new Set();

for (const item of links) {
  const parsed = parseLink(item.raw);
  if (!parsed.ok) {
    errors.push(`${item.file}: ${parsed.error} (${item.raw})`);
    continue;
  }
  destinations.add(parsed.destination);
  const seen = adrefs.get(parsed.adref) ?? [];
  seen.push(item.file);
  adrefs.set(parsed.adref, seen);
}

for (const [adref, filesForAdref] of adrefs) {
  const uniqueFiles = [...new Set(filesForAdref)];
  // The same placement can appear in HTML and the JS bundle; that is expected.
  // Flag an adref only when it is reused across different HTML pages.
  const htmlFiles = uniqueFiles.filter((file) => file.endsWith(".html"));
  if (htmlFiles.length > 1) {
    errors.push(`adref ${adref} is reused across pages: ${htmlFiles.join(", ")}`);
  }
}

async function checkLive(url) {
  const response = await fetch(url, {
    method: "GET",
    redirect: "follow",
    headers: { "user-agent": "FaceValueFC-linkcheck/1.0" },
  });
  return response.status;
}

const liveFailures = [];
for (const destination of destinations) {
  try {
    const status = await checkLive(destination);
    if (status !== 200) liveFailures.push(`${status} ${destination}`);
  } catch (error) {
    liveFailures.push(`ERR ${destination} ${error instanceof Error ? error.message : error}`);
  }
}

console.log(`P1 Travel links found: ${links.length}`);
console.log(`Unique adrefs: ${adrefs.size}`);
console.log(`Unique destinations: ${destinations.size}`);
console.log("Sample adrefs:", [...adrefs.keys()].slice(0, 12).join(", "));

if (errors.length || liveFailures.length) {
  for (const error of errors) console.error("CHECK:", error);
  for (const error of liveFailures) console.error("LIVE:", error);
  process.exit(1);
}

console.log("All P1 Travel links use camref:1100l6BcuN, unique /ar: values, encoded destinations, and verified 200 OK pages.");
