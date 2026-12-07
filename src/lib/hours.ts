/**
 * The weekly hours, as the business posts them. Times are Charlotte wall time
 * ("08:00"), whatever zone the visitor is in (CLAUDE.md §7).
 *
 * Phase 1 only shows these hours. The live "Open now" status arrives with the
 * owners' editor in phase 2 (decision D5).
 */
export type WeeklyHours = {
  /** Days the cart serves: 0 is Sunday, 6 is Saturday. */
  readonly days: readonly number[];
  readonly opens: string;
  readonly closes: string;
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/** The week as it is read aloud: Monday first, Sunday last. */
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;

/** "08:00" becomes "8 AM"; "13:30" becomes "1:30 PM". */
export function formatClock(time: string): string {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) throw new Error(`Not a 24-hour time: "${time}"`);
  const hour = Number(match[1]);
  const minute = match[2];
  const suffix = hour < 12 ? "AM" : "PM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return minute === "00" ? `${hour12} ${suffix}` : `${hour12}:${minute} ${suffix}`;
}

/** Names a set of days: three or more in a row become "Monday to Friday". */
export function describeDays(days: readonly number[]): string {
  const runs: number[][] = [];
  let run: number[] = [];
  for (const day of WEEK_ORDER) {
    if (days.includes(day)) {
      run.push(day);
    } else if (run.length > 0) {
      runs.push(run);
      run = [];
    }
  }
  if (run.length > 0) runs.push(run);

  const name = (day: number | undefined) => (day === undefined ? "" : DAY_NAMES[day]);
  return runs
    .map((r) =>
      r.length >= 3
        ? `${name(r[0])} to ${name(r[r.length - 1])}`
        : r.map(name).join(", "),
    )
    .join(", ");
}

/** "8 AM to 2 PM" */
export function hoursRange(hours: WeeklyHours): string {
  return `${formatClock(hours.opens)} to ${formatClock(hours.closes)}`;
}

/** "Monday to Friday, 8 AM to 2 PM" */
export function hoursSummary(hours: WeeklyHours): string {
  return `${describeDays(hours.days)}, ${hoursRange(hours)}`;
}

/** The week as rows for the hours list: open days first, then closed days. */
export function weekRows(hours: WeeklyHours): Array<{ days: string; hours: string }> {
  const closed = WEEK_ORDER.filter((day) => !hours.days.includes(day));
  const rows = [{ days: describeDays(hours.days), hours: hoursRange(hours) }];
  if (closed.length > 0) rows.push({ days: describeDays(closed), hours: "Closed" });
  return rows;
}
