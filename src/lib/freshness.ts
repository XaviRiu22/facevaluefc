import type { Fixture } from "@/lib/media";

export function buildTimeMs(): number {
  const raw = process.env.NEXT_PUBLIC_BUILD_TIME;
  const parsed = raw ? Date.parse(raw) : Number.NaN;
  return Number.isFinite(parsed) ? parsed : Date.now();
}

export function fixtureKickoffMs(fixture: Fixture): number {
  return Date.parse(fixture.date_iso);
}

export function isUpcomingFixture(fixture: Fixture, nowMs: number): boolean {
  const kickoff = fixtureKickoffMs(fixture);
  return Number.isFinite(kickoff) && kickoff > nowMs;
}

export function upcomingFixtures(fixtures: Fixture[], nowMs: number): Fixture[] {
  return fixtures.filter((fixture) => isUpcomingFixture(fixture, nowMs));
}

export function calendarDateLocal(ms: number): string {
  const date = new Date(ms);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function laterDate(a: string, b: string): string {
  return a > b ? a : b;
}
