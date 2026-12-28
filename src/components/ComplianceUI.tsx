import { useEffect, useState } from 'react';
import { COOKIE_STORAGE_KEY } from '../lib/siteConfig';
import { Link } from './Router';

export function AdSlot({ className = '', label = 'Advertisement' }: { className?: string; label?: string }) {
  return (
    <aside
      aria-label={label}
      className={`flex min-h-[90px] w-full items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center ${className}`}
    >
      <span className="text-xs font-medium tracking-wide text-slate-500">{label}</span>
    </aside>
  );
}

export function RecommendedDisclosure() {
  return (
    <section
      aria-labelledby="recommended-heading"
      className="border-t border-slate-200 pt-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Recommended</p>
          <h2 id="recommended-heading" className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
            Companion Scheduling Resource
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Affiliate disclosure: sponsored placeholder link, no endorsement implied.
        </p>
      </div>
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div className="max-w-2xl">
          <h3 className="text-base font-semibold text-slate-900">
            Partner Calendar &amp; Project Timeline Slot
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            This reserved partner placement is a neutral placeholder demonstrating compliant link
            attribution. No tracking scripts or third-party referral IDs are active on this page.
          </p>
        </div>
        <a
          href="#"
          rel="nofollow sponsored"
          onClick={(e) => e.preventDefault()}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
        >
          View Resource
        </a>
      </div>
    </section>
  );
}

export type ConsentChoice = 'accepted' | 'rejected' | null;

export function readStoredConsent(): ConsentChoice {
  try {
    const val = (typeof window !== 'undefined' ? window.localStorage.getItem(COOKIE_STORAGE_KEY) : null);
    if (val === 'accepted' || val === 'rejected') return val;
    return null;
  } catch {
    return null;
  }
}

export function CookieBanner({
  forceOpen,
  onCloseForce,
  onConsentChange,
}: {
  forceOpen: boolean;
  onCloseForce: () => void;
  onConsentChange?: (choice: ConsentChoice) => void;
}) {
  const [choice, setChoice] = useState<ConsentChoice>(() =>
    typeof window !== 'undefined' ? readStoredConsent() : null
  );

  useEffect(() => {
    const sync = () => setChoice(readStoredConsent());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const visible = forceOpen || choice === null;
  if (!visible) return null;

  const saveChoice = (next: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, next);
    } catch {
      // ignore storage quota / private mode failures
    }
    setChoice(next);
    onConsentChange?.(next);
    onCloseForce();
  };

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/98 px-4 py-2.5 backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-xs leading-snug text-slate-600 sm:text-[13px]">
          This site saves only your cookie preference in localStorage and includes labelled ad
          placeholders with no active ad trackers.{' '}
          <Link
            to="/privacy"
            className="font-medium text-[#1E3A8A] underline underline-offset-2 hover:text-[#172554]"
          >
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => saveChoice('rejected')}
            className="inline-flex min-h-[34px] items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => saveChoice('accepted')}
            className="inline-flex min-h-[34px] items-center justify-center whitespace-nowrap rounded-md bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#172554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
