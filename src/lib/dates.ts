/** Date-only helpers. Calendar math uses UTC; the rental day boundary is Santa Rosa. */

export function sonomaToday(): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Los_Angeles" }).format(new Date());
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function utcWeekday(value: string): number {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** Friday, Saturday, or Sunday. Weekend rentals run Friday evening through Sunday evening. */
export function isWeekendRentalDate(value: string): boolean {
  const day = utcWeekday(value);
  return day === 0 || day === 5 || day === 6;
}

export function addUtcDays(value: string, days: number): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function weekendFriday(value: string): string {
  const day = utcWeekday(value);
  if (day === 5) return value;
  if (day === 6) return addUtcDays(value, -1);
  if (day === 0) return addUtcDays(value, -2);
  return value;
}

export function weekendDates(value: string): [string, string, string] {
  const friday = weekendFriday(value);
  return [friday, addUtcDays(friday, 1), addUtcDays(friday, 2)];
}

export function nextWeekendRentalDate(from: string): string {
  let value = from;
  while (!isWeekendRentalDate(value)) {
    value = addUtcDays(value, 1);
  }
  return value;
}

export function previousWeekendRentalDate(from: string, min: string): string | null {
  let value = from;
  while (value >= min) {
    if (isWeekendRentalDate(value)) return value;
    value = addUtcDays(value, -1);
  }
  return null;
}
