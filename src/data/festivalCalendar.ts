// Zero-based Gregorian months. Movable holidays are resolved only when a year is supplied.
export const festivalMonths = {
  new_year: 0, lunar_new_year: 1, carnival: 1, nowruz: 2, eid: 3, diwali: 10, winter_lights: 11,
} as const;
export type FestivalId = keyof typeof festivalMonths;

// Published or projected main observance dates in India, stored at month precision.
const diwaliMonths = [9, 10, 9, 9, 10, 9, 10, 10, 9, 10, 9, 9, 10, 9, 10, 10, 9, 10, 10, 9];
const firstDiwaliYear = 2025;
const lunarMonths = new Map<string, number[]>();

function calendarMonths(year: number, calendar: 'chinese' | 'islamic-umalqura', month: number) {
  const key = calendar + year;
  const cached = lunarMonths.get(key);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat('en-u-nu-latn', { calendar, timeZone: 'UTC', day: 'numeric', month: 'numeric' });
  const months: number[] = [];
  for (const date = new Date(Date.UTC(year, 0, 1)); date.getUTCFullYear() === year; date.setUTCDate(date.getUTCDate() + 1)) {
    const parts = formatter.formatToParts(date);
    if (parts.find((part) => part.type === 'month')?.value === String(month)
      && parts.find((part) => part.type === 'day')?.value === '1') months.push(date.getUTCMonth());
  }
  lunarMonths.set(key, months);
  return months;
}

function carnivalMonth(year: number) {
  // Gregorian computus, then count back to the day before Ash Wednesday.
  const cycle = year % 19;
  const century = Math.floor(year / 100);
  const withinCentury = year % 100;
  const correction = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
  const epact = (19 * cycle + century - Math.floor(century / 4) - correction + 15) % 30;
  const weekday = (32 + 2 * (century % 4) + 2 * Math.floor(withinCentury / 4) - epact - withinCentury % 4) % 7;
  const offset = epact + weekday - 7 * Math.floor((cycle + 11 * epact + 22 * weekday) / 451) + 114;
  return new Date(Date.UTC(year, Math.floor(offset / 31) - 1, offset % 31 + 1 - 47)).getUTCMonth();
}

export function festivalFallsIn(id: FestivalId, month: number, year?: number) {
  if (year === undefined) return festivalMonths[id] === month;
  switch (id) {
    case 'lunar_new_year': return calendarMonths(year, 'chinese', 1).includes(month);
    case 'eid': return calendarMonths(year, 'islamic-umalqura', 10).includes(month);
    case 'carnival': return carnivalMonth(year) === month;
    case 'diwali': return (diwaliMonths[year - firstDiwaliYear] ?? festivalMonths.diwali) === month;
    default: return festivalMonths[id] === month;
  }
}
