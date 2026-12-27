import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_NAME } from '../lib/siteConfig';
import { Link, useRouter } from './Router';

const NAV_ITEMS = [
  { label: 'Calculator', to: '/' },
  { label: 'Guides', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({
  children,
  onOpenCookiePrefs,
}: {
  children: React.ReactNode;
  onOpenCookiePrefs: () => void;
}) {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (target: string) => {
    if (target === '/') return path === '/';
    return path === target || path.startsWith(`${target}/`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#1E3A8A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone top bar contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] sm:text-lg"
          >
            {SITE_NAME}
          </Link>

          {/* Zone 2: Clean single-line text navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors hover:text-[#1E3A8A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive(item.to)
                    ? 'text-[#1E3A8A] underline underline-offset-4'
                    : 'text-slate-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: Single primary action (desktop) / menu toggle (mobile) */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to={path === '/' ? '/?mode=countdown#calculator' : '/'}
              className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] md:inline-flex"
            >
              {path === '/' ? 'Live Countdown' : 'Open Calculator'}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive(item.to)
                      ? 'bg-slate-100 text-[#1E3A8A]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/privacy"
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                  isActive('/privacy')
                    ? 'bg-slate-100 text-[#1E3A8A]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Privacy Policy
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white pb-16 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link
                to="/"
                className="text-base font-bold tracking-tight text-slate-900"
              >
                {SITE_NAME}
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
                Timezone-safe UTC date math directly in your browser. Count days between dates,
                shift deadlines by calendar or business days, and follow live countdowns without
                accounts or server tracking.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-slate-900">Calculator Modes</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/?mode=between" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Days Between Dates
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=add" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Add or Subtract Dates
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=business" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Business Days Add
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=countdown" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Live Countdown
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-slate-900">Site &amp; Legal</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/blog" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    All Guides
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4">
                    Privacy Policy
                  </Link>
                </li>
                <li className="col-span-2">
                  <button
                    type="button"
                    onClick={onOpenCookiePrefs}
                    className="text-left text-sm text-slate-600 hover:text-[#1E3A8A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                  >
                    Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Date Calculator · Canonical domain: datecalculatorabid.vercel.app</p>
            <p>All calculations run client-side in UTC.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
