export function formatPeriod(
  start: string,
  end: string | null,
  lang: string,
  present: string,
) {
  const fmt = (ym: string) =>
    new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(
      new Date(`${ym}-01T00:00:00Z`),
    );
  return `${fmt(start)} – ${end ? fmt(end) : present}`;
}

/** `end` undefined = a single year, null = still ongoing. */
export function formatYears(start: string, end: string | null | undefined, present: string) {
  return end === undefined ? start : `${start} – ${end ?? present}`;
}
