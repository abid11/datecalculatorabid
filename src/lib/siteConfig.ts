export const SITE_URL = 'https://datecalculatorabid.vercel.app';
export const SITE_NAME = 'Date Calculator';
export const SITE_TAGLINE = 'Days Between Dates & Add/Subtract Days';
export const CONTACT_EMAIL = 'contact@datecalculatorabid.vercel.app';
export const COOKIE_STORAGE_KEY = 'dc_cookie_consent_v1';

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How many days are between 2026-01-01 and 2026-01-31?',
    answer:
      'There are 30 calendar days between 2026-01-01 and 2026-01-31 when the end date is excluded (4 weeks and 2 days, or 22 business days). When the end date is included, the span counts 31 calendar days.',
  },
  {
    question: 'Why does this date calculator use UTC date math?',
    answer:
      'Standard local-time JavaScript dates shift by an hour during Daylight Saving Time transitions, which can occasionally turn a calendar day into 23 or 25 hours and introduce off-by-one errors. UTC midnight timestamps never shift for Daylight Saving Time, so every calendar day is always exactly 86,400,000 milliseconds.',
  },
  {
    question: 'What is the difference between excluding and including the end date?',
    answer:
      'Excluding the end date measures the elapsed nights or 24-hour intervals between two dates (January 1 to January 31 equals 30 days). Including the end date counts both boundary calendar dates as active days (January 1 through January 31 inclusive equals 31 days), which is common for rental periods, leave allowances, and event schedules.',
  },
  {
    question: 'How are business days calculated?',
    answer:
      'Business days count Monday through Friday and exclude Saturdays and Sundays. Regional or company-specific public holidays are not automatically deducted because they vary by country, state, and employer.',
  },
  {
    question: 'How does adding months handle month-end dates like January 31?',
    answer:
      'When adding or subtracting months lands on a day number that does not exist in the target month (for example, January 31 plus 1 month), the calculator clamps the result to the last valid calendar day of that target month (February 28 in a common year, or February 29 in a leap year) and shows a clear notice.',
  },
  {
    question: 'Are my dates saved or sent to a server?',
    answer:
      'No. Every calculation runs completely inside your browser with no backend, no account requirement, and no server storage. Only your cookie consent preference is saved in localStorage on your device.',
  },
];

export function canonicalUrl(path: string): string {
  if (!path || path === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}
