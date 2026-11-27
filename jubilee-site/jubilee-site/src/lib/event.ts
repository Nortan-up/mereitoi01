// Single source of truth for the celebration. Everything on the page derives from here.
export const EVENT = {
  honoree: "Ғабит",
  honoreeGenitive: "Ғабиттің",
  age: 60,
  year: 2027,
  month: 6,
  day: 20,
  time: "18:00",
  // Almaty is UTC+5.
  startsAt: "2027-06-20T18:00:00+05:00",
  city: "АСТАНА ҚАЛАСЫ",
  // Street line is shown only when set.
  street: "",
  mapUrl: "https://2gis.kz/astana/firm/70000001088015037",
} as const;

export const MONTHS_KK = [
  "Қаңтар",
  "Ақпан",
  "Наурыз",
  "Сәуір",
  "Мамыр",
  "Маусым",
  "Шілде",
  "Тамыз",
  "Қыркүйек",
  "Қазан",
  "Қараша",
  "Желтоқсан",
] as const;

// Monday first.
export const WEEKDAYS_KK = [
  "Дүйсенбі",
  "Сейсенбі",
  "Сәрсенбі",
  "Бейсенбі",
  "Жұма",
  "Сенбі",
  "Жексенбі",
] as const;
export const WEEKDAYS_SHORT_KK = ["ДС", "СС", "СР", "БС", "ЖМ", "СН", "ЖС"] as const;

/** 0 = Monday … 6 = Sunday, independent of the viewer's time zone. */
export function weekdayIndex(year: number, month: number, day: number): number {
  return (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7;
}

export function monthName(month: number): string {
  return MONTHS_KK[month - 1] ?? "";
}

export function weekdayName(year: number, month: number, day: number): string {
  return WEEKDAYS_KK[weekdayIndex(year, month, day)] ?? "";
}

/** Monday-first weeks; empty cells are null. */
export function calendarWeeks(year: number, month: number): (number | null)[][] {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (number | null)[] = Array.from(
    { length: weekdayIndex(year, month, 1) },
    () => null,
  );
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export type CountdownParts = { days: number; hours: number; minutes: number; seconds: number };

export function countdownParts(targetMs: number, nowMs: number): CountdownParts {
  const total = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
