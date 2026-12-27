export const MS_PER_DAY = 86_400_000;
export const MS_PER_HOUR = 3_600_000;
export const MS_PER_MINUTE = 60_000;
export const MS_PER_SECOND = 1_000;

export interface ParsedDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export interface DaysBetweenResult {
  startISO: string;
  endISO: string;
  includeEnd: boolean;
  isReversed: boolean;
  isSameDay: boolean;
  rawSignedDays: number;
  totalDays: number;
  weeks: number;
  remainingDays: number;
  years: number;
  months: number;
  days: number;
  businessDays: number;
  weekendDays: number;
  hours: number;
  minutes: number;
  seconds: number;
  startWeekday: string;
  endWeekday: string;
}

export interface AddSubtractResult {
  baseISO: string;
  resultISO: string;
  direction: 'add' | 'subtract';
  weekday: string;
  totalCalendarDays: number;
  clampedMonthEnd: boolean;
  isLeapYearResult: boolean;
}

export interface BusinessDaysAddResult {
  baseISO: string;
  resultISO: string;
  direction: 'add' | 'subtract';
  businessDaysMoved: number;
  calendarDaysSpanned: number;
  weekendDaysSkipped: number;
  weekday: string;
  startedOnWeekend: boolean;
}

export interface CountdownResult {
  targetISO: string;
  targetWeekday: string;
  isPast: boolean;
  isToday: boolean;
  totalMilliseconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  weeks: number;
  remainingDays: number;
}

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month1To12: number): number {
  return new Date(Date.UTC(year, month1To12, 0)).getUTCDate();
}

export function parseISODate(iso: string): ParsedDate | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [yStr, mStr, dStr] = iso.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1 ||
    year > 9999 ||
    month < 1 ||
    month > 12 ||
    day < 1
  ) {
    return null;
  }
  if (day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function toUTCTimestamp(iso: string): number | null {
  const parsed = parseISODate(iso);
  if (!parsed) return null;
  const d = new Date(0);
  d.setUTCFullYear(parsed.year, parsed.month - 1, parsed.day);
  d.setUTCHours(0, 0, 0, 0);
  return d.getTime();
}

export function timestampToISO(ts: number): string {
  const d = new Date(ts);
  const y = String(d.getUTCFullYear()).padStart(4, '0');
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getTodayUTCISO(): string {
  const now = new Date();
  const y = String(now.getUTCFullYear()).padStart(4, '0');
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekdayName(iso: string): string {
  const ts = toUTCTimestamp(iso);
  if (ts === null) return '';
  return WEEKDAY_NAMES[new Date(ts).getUTCDay()];
}

export function formatLongDateUTC(iso: string): string {
  const parsed = parseISODate(iso);
  if (!parsed) return iso;
  const weekday = getWeekdayName(iso);
  const monthName = MONTH_NAMES[parsed.month - 1];
  return `${weekday}, ${monthName} ${parsed.day}, ${parsed.year}`;
}

export function formatShortDateUTC(iso: string): string {
  const parsed = parseISODate(iso);
  if (!parsed) return iso;
  const monthName = MONTH_NAMES[parsed.month - 1].slice(0, 3);
  return `${monthName} ${parsed.day}, ${parsed.year}`;
}

export function shiftISODays(iso: string, deltaDays: number): string {
  const ts = toUTCTimestamp(iso);
  if (ts === null) return iso;
  return timestampToISO(ts + Math.trunc(deltaDays) * MS_PER_DAY);
}

/**
 * Adds/subtracts whole years and months in UTC, clamping the day of month
 * to the maximum valid day in the target month (e.g. Jan 31 + 1 month -> Feb 28).
 */
function addYearsMonthsUTC(
  parsed: ParsedDate,
  totalMonthsDelta: number
): { parsed: ParsedDate; clamped: boolean } {
  const absoluteMonthIndex = parsed.year * 12 + (parsed.month - 1) + totalMonthsDelta;
  const targetYear = Math.floor(absoluteMonthIndex / 12);
  const targetMonth = ((absoluteMonthIndex % 12) + 12) % 12 + 1;
  const maxDay = daysInMonth(targetYear, targetMonth);
  const clamped = parsed.day > maxDay;
  return {
    parsed: {
      year: targetYear,
      month: targetMonth,
      day: Math.min(parsed.day, maxDay),
    },
    clamped,
  };
}

function makeUTCFromParsed(p: ParsedDate): number {
  const d = new Date(0);
  d.setUTCFullYear(p.year, p.month - 1, p.day);
  d.setUTCHours(0, 0, 0, 0);
  return d.getTime();
}

function countWeekdaysInclusiveUTC(startTs: number, endTs: number): { business: number; weekend: number } {
  if (endTs < startTs) {
    return { business: 0, weekend: 0 };
  }
  const totalDays = Math.round((endTs - startTs) / MS_PER_DAY) + 1;
  const fullWeeks = Math.floor(totalDays / 7);
  const remainder = totalDays % 7;

  let business = fullWeeks * 5;
  let weekend = fullWeeks * 2;
  const startDow = new Date(startTs).getUTCDay(); // 0=Sun, 6=Sat

  for (let i = 0; i < remainder; i++) {
    const dow = (startDow + i) % 7;
    if (dow === 0 || dow === 6) {
      weekend += 1;
    } else {
      business += 1;
    }
  }

  return { business, weekend };
}

function breakdownYMD(startISO: string, exclusiveEndISO: string): { years: number; months: number; days: number } {
  const start = parseISODate(startISO);
  const end = parseISODate(exclusiveEndISO);
  if (!start || !end) return { years: 0, months: 0, days: 0 };

  const startTs = makeUTCFromParsed(start);
  const endTs = makeUTCFromParsed(end);
  if (endTs <= startTs) return { years: 0, months: 0, days: 0 };

  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
  let anchor = addYearsMonthsUTC(start, totalMonths).parsed;
  let anchorTs = makeUTCFromParsed(anchor);

  if (anchorTs > endTs) {
    totalMonths -= 1;
    anchor = addYearsMonthsUTC(start, totalMonths).parsed;
    anchorTs = makeUTCFromParsed(anchor);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = Math.round((endTs - anchorTs) / MS_PER_DAY);

  return { years, months, days };
}

export function calculateDaysBetween(
  startISO: string,
  endISO: string,
  includeEnd: boolean
): DaysBetweenResult | null {
  const startTs = toUTCTimestamp(startISO);
  const endTs = toUTCTimestamp(endISO);
  if (startTs === null || endTs === null) return null;

  const rawSignedDays = Math.round((endTs - startTs) / MS_PER_DAY);
  const isReversed = rawSignedDays < 0;
  const isSameDay = rawSignedDays === 0;

  const earlierTs = isReversed ? endTs : startTs;
  const laterTs = isReversed ? startTs : endTs;
  const earlierISO = timestampToISO(earlierTs);
  const laterISO = timestampToISO(laterTs);

  const absDiffDays = Math.abs(rawSignedDays);
  const totalDays = includeEnd ? absDiffDays + 1 : absDiffDays;
  const weeks = Math.floor(totalDays / 7);
  const remainingDays = totalDays % 7;

  // For Y/M/D breakdown, inclusive count adds 1 day to the exclusive endpoint.
  const exclusiveEndForYMD = includeEnd ? timestampToISO(laterTs + MS_PER_DAY) : laterISO;
  const { years, months, days } = breakdownYMD(earlierISO, exclusiveEndForYMD);

  // Business days count weekdays inside the active span.
  let businessDays = 0;
  let weekendDays = 0;
  if (totalDays > 0) {
    const rangeEndTs = includeEnd ? laterTs : laterTs - MS_PER_DAY;
    const counted = countWeekdaysInclusiveUTC(earlierTs, rangeEndTs);
    businessDays = counted.business;
    weekendDays = counted.weekend;
  }

  return {
    startISO,
    endISO,
    includeEnd,
    isReversed,
    isSameDay,
    rawSignedDays,
    totalDays,
    weeks,
    remainingDays,
    years,
    months,
    days,
    businessDays,
    weekendDays,
    hours: totalDays * 24,
    minutes: totalDays * 1440,
    seconds: totalDays * 86400,
    startWeekday: getWeekdayName(startISO),
    endWeekday: getWeekdayName(endISO),
  };
}

export function calculateAddSubtract(
  baseISO: string,
  direction: 'add' | 'subtract',
  yearsInput: number,
  monthsInput: number,
  weeksInput: number,
  daysInput: number
): AddSubtractResult | null {
  const parsed = parseISODate(baseISO);
  if (!parsed) return null;

  const sign = direction === 'add' ? 1 : -1;
  const years = Math.max(0, Math.floor(Math.abs(yearsInput || 0)));
  const months = Math.max(0, Math.floor(Math.abs(monthsInput || 0)));
  const weeks = Math.max(0, Math.floor(Math.abs(weeksInput || 0)));
  const days = Math.max(0, Math.floor(Math.abs(daysInput || 0)));

  const totalMonthsDelta = (years * 12 + months) * sign;
  const { parsed: ymDate, clamped } = addYearsMonthsUTC(parsed, totalMonthsDelta);
  const ymTs = makeUTCFromParsed(ymDate);
  const extraDaysDelta = (weeks * 7 + days) * sign;
  const finalTs = ymTs + extraDaysDelta * MS_PER_DAY;
  const resultISO = timestampToISO(finalTs);
  const baseTs = makeUTCFromParsed(parsed);
  const totalCalendarDays = Math.abs(Math.round((finalTs - baseTs) / MS_PER_DAY));
  const resultParsed = parseISODate(resultISO);

  return {
    baseISO,
    resultISO,
    direction,
    weekday: getWeekdayName(resultISO),
    totalCalendarDays,
    clampedMonthEnd: clamped,
    isLeapYearResult: resultParsed ? isLeapYear(resultParsed.year) : false,
  };
}

export function calculateBusinessDaysAdd(
  baseISO: string,
  direction: 'add' | 'subtract',
  businessDaysInput: number
): BusinessDaysAddResult | null {
  const baseTs = toUTCTimestamp(baseISO);
  if (baseTs === null) return null;

  const count = Math.max(0, Math.floor(Math.abs(businessDaysInput || 0)));
  const step = direction === 'add' ? 1 : -1;
  const startDow = new Date(baseTs).getUTCDay();
  const startedOnWeekend = startDow === 0 || startDow === 6;

  if (count === 0) {
    return {
      baseISO,
      resultISO: baseISO,
      direction,
      businessDaysMoved: 0,
      calendarDaysSpanned: 0,
      weekendDaysSkipped: 0,
      weekday: getWeekdayName(baseISO),
      startedOnWeekend,
    };
  }

  // Fast-forward full business weeks (5 business days = 7 calendar days)
  const fullWeeks = Math.floor(count / 5);
  let remaining = count % 5;
  let currentTs = baseTs + fullWeeks * 7 * step * MS_PER_DAY;

  // If we jumped full weeks from a weekend, landing day is still that same weekend day.
  // Remaining loop advances strictly over weekday slots (Mon–Fri).
  while (remaining > 0) {
    currentTs += step * MS_PER_DAY;
    const dow = new Date(currentTs).getUTCDay();
    if (dow !== 0 && dow !== 6) {
      remaining -= 1;
    }
  }

  // Ensure if count is a multiple of 5 and started on a weekend, we step off the weekend
  // so the resulting date is always a business day (Monday–Friday).
  if (startedOnWeekend && count % 5 === 0) {
    // Undo 1 full week step? No, better: advance step by step if current is weekend.
    // Wait: exact mathematical check! Let's re-run cleanly for startedOnWeekend:
    // If starting on Saturday (+1 business day = Monday; +5 business days = Friday).
    // If we jumped +7 from Sat we land on next Sat (1 weekend passed, 5 weekdays passed: Mon..Fri),
    // so stepping backward 1 day gives Friday!
    let adjustedTs = baseTs;
    let moved = 0;
    const adjustWeeks = Math.max(0, Math.floor((count - 1) / 5));
    let left = count - adjustWeeks * 5;
    adjustedTs = baseTs + adjustWeeks * 7 * step * MS_PER_DAY;
    while (left > 0) {
      adjustedTs += step * MS_PER_DAY;
      const dow = new Date(adjustedTs).getUTCDay();
      if (dow !== 0 && dow !== 6) {
        left -= 1;
        moved += 1;
      }
    }
    void moved;
    currentTs = adjustedTs;
  }

  const resultISO = timestampToISO(currentTs);
  const calendarDaysSpanned = Math.abs(Math.round((currentTs - baseTs) / MS_PER_DAY));
  const weekendDaysSkipped = Math.max(0, calendarDaysSpanned - count);

  return {
    baseISO,
    resultISO,
    direction,
    businessDaysMoved: count,
    calendarDaysSpanned,
    weekendDaysSkipped,
    weekday: getWeekdayName(resultISO),
    startedOnWeekend,
  };
}

export function calculateCountdown(targetISO: string, nowMs: number): CountdownResult | null {
  const targetTs = toUTCTimestamp(targetISO);
  if (targetTs === null) return null;

  const todayISO = getTodayUTCISO();
  const isToday = targetISO === todayISO;
  const diffMs = targetTs - nowMs;
  const isPast = diffMs < 0 && !isToday;
  const absMs = Math.abs(diffMs);

  const days = Math.floor(absMs / MS_PER_DAY);
  const hours = Math.floor((absMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((absMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((absMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    targetISO,
    targetWeekday: getWeekdayName(targetISO),
    isPast,
    isToday,
    totalMilliseconds: diffMs,
    days,
    hours,
    minutes,
    seconds,
    weeks: Math.floor(days / 7),
    remainingDays: days % 7,
  };
}
