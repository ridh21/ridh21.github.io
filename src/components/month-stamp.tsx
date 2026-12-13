const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "oct ’26", with the full year for screen readers. */
export function MonthStamp({ date }: { date: string }) {
  const d = new Date(`${date}T00:00:00Z`);
  const year = String(d.getUTCFullYear());
  return (
    <>
      {MONTHS[d.getUTCMonth()]} <span aria-hidden="true">’{year.slice(2)}</span>
      <span className="sr-only">{year}</span>
    </>
  );
}
