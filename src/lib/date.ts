// Workers run in UTC, so dates must be formatted with an explicit time zone
const JST_DATE_FORMAT = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Format an ISO date string as a JST calendar date, e.g. "2026-11-17" or "2026/11/17" */
export const formatJstDate = (iso: string, separator: "-" | "/" = "-") => {
  const p = Object.fromEntries(
    JST_DATE_FORMAT.formatToParts(new Date(iso)).map(({ type, value }) => [type, value]),
  );
  return [p.year, p.month, p.day].join(separator);
};
