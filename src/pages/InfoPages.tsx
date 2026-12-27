import { useEffect } from 'react';
import { Mail } from 'lucide-react';
import { AdSlot } from '../components/ComplianceUI';
import { Link } from '../components/Router';
import { applyRouteSeo } from '../lib/seo';
import { canonicalUrl, CONTACT_EMAIL, COOKIE_STORAGE_KEY } from '../lib/siteConfig';

export function AboutPage() {
  useEffect(() => {
    applyRouteSeo({
      path: '/about',
      title: 'About Date Calculator — UTC Precision & Client-Side Design',
      description:
        'Learn how Date Calculator computes days between dates, business days, and countdowns using timezone-safe UTC math with zero backend or accounts.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Date Calculator',
          url: canonicalUrl('/about'),
        },
      ],
    });
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-[#1E3A8A] hover:underline">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-700">About</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        About Date Calculator
      </h1>
      <div className="article-prose mt-6">
        <p>
          <strong>Date Calculator</strong> (published at{' '}
          <code>https://datecalculatorabid.vercel.app</code>) is a free, browser-based utility built
          for clear, repeatable calendar math. It focuses on four everyday tasks: measuring days
          between two dates, adding or subtracting years/months/weeks/days, stepping forward or
          backward by Monday–Friday business days, and following live UTC countdowns.
        </p>

        <h2>Why UTC Date Math Matters</h2>
        <p>
          Many simple online calculators rely on local browser timestamps. When a date range crosses
          a Daylight Saving Time transition, a single calendar day temporarily becomes 23 or 25
          hours long, which can cause subtle rounding bugs. Here, every date input is converted
          strictly to UTC midnight (<code>00:00:00Z</code>) so every day equals exactly{' '}
          <code>86,400,000</code> milliseconds regardless of where you open the site.
        </p>

        <h2>No Sign-Up, No Backend, No Hidden Storage</h2>
        <p>
          Every calculation runs instantaneously inside your own browser using plain TypeScript. We
          do not run user accounts, send your selected dates to external servers, or store personal
          timelines in a database.
        </p>

        <h2>What About Public Holidays?</h2>
        <p>
          Business-day calculations exclude Saturdays and Sundays globally. Because statutory and
          regional holidays vary widely by country, province, and employer, public holidays are not
          automatically deducted. When working on legal filings or banking cut-offs, verify local
          observed holidays separately.
        </p>

        <p>
          Have feedback or spotted an edge case? Visit our <Link to="/contact">Contact page</Link>{' '}
          or read our <Link to="/blog">ten date calculation guides</Link> for worked examples.
        </p>
      </div>
    </div>
  );
}

export function PrivacyPage({ onOpenCookiePrefs }: { onOpenCookiePrefs: () => void }) {
  useEffect(() => {
    applyRouteSeo({
      path: '/privacy',
      title: 'Privacy Policy — Cookies, localStorage & Ad Placeholders | Date Calculator',
      description:
        'Plain-language privacy policy covering client-side date calculations, cookies, localStorage consent storage, AdSense placeholders, and affiliate disclosures.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy',
          url: canonicalUrl('/privacy'),
        },
      ],
    });
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-[#1E3A8A] hover:underline">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-700">Privacy Policy</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 27, 2026</p>

      <div className="article-prose mt-6">
        <p>
          Date Calculator (<code>https://datecalculatorabid.vercel.app</code>) is designed to
          collect as little data as possible. This page explains clearly how browser storage,
          cookies, advertising placeholders, and outbound links are handled.
        </p>

        <h2>1. Calculations Stay on Your Device</h2>
        <p>
          All date calculations—including start dates, end dates, offsets, and countdown targets—are
          processed purely in client-side JavaScript inside your browser. There is no application
          backend, no account login, and no database storing the dates you enter.
        </p>

        <h2>2. Cookies and localStorage</h2>
        <p>
          When you interact with the cookie consent banner, your choice (<code>accepted</code> or{' '}
          <code>rejected</code>) is saved locally under the browser key{' '}
          <code>{COOKIE_STORAGE_KEY}</code> in <code>localStorage</code> so the banner does not
          reappear on every page visit. You can change or reset this choice at any time using the
          button below or the Cookie Preferences link in the footer.
        </p>

        <h2>3. Advertising &amp; AdSense Placeholders</h2>
        <p>
          This site currently displays dashed layout containers labelled{' '}
          <strong>“Advertisement”</strong> strictly as static visual placeholders. No active
          Google AdSense script, publisher ID, personalized ad cookie, or third-party behavioral
          tracker is currently loaded or executed. If live advertising is enabled in the future,
          this Privacy Policy and the consent mechanism will be updated prior to activating any ad
          scripts.
        </p>

        <h2>4. Recommended / Sponsored Link Disclosure</h2>
        <p>
          Pages may include a labelled <strong>“Recommended”</strong> placeholder card containing
          an outbound link marked with <code>rel=&quot;nofollow sponsored&quot;</code>. The current
          placeholder uses <code>href=&quot;#&quot;</code> with no active referral code or
          tracking parameter.
        </p>

        <h2>5. Hosting Logs</h2>
        <p>
          Static files served via standard web hosting providers (such as Vercel) may generate
          routine server access logs (e.g., IP address, browser user agent, requested URL path) for
          operational reliability and security. Date Calculator does not sell or combine this data.
        </p>

        <h2>6. Contact</h2>
        <p>
          For privacy questions, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>

      <div className="mt-8 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={onOpenCookiePrefs}
          className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
        >
          Manage Cookie Preferences
        </button>
      </div>
    </div>
  );
}

export function ContactPage() {
  useEffect(() => {
    applyRouteSeo({
      path: '/contact',
      title: 'Contact — Date Calculator',
      description:
        'Get in touch with Date Calculator via email for bug reports, calendar edge-case feedback, or general inquiries.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Date Calculator',
          url: canonicalUrl('/contact'),
        },
      ],
    });
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-[#1E3A8A] hover:underline">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-700">Contact</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Contact
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
        Because Date Calculator runs purely client-side with no backend form processor, the easiest
        way to reach us is directly by email.
      </p>

      <div className="mt-8 rounded-md border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Email</p>
            <p className="mt-1 font-mono text-base font-semibold text-slate-900 sm:text-lg">
              {CONTACT_EMAIL}
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Date%20Calculator%20Feedback`}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">
          <p className="font-medium text-slate-800">Helpful details for calculation reports</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Which mode you used (Days Between, Add/Subtract, Business Days, or Countdown).</li>
            <li>The exact input dates in <code>YYYY-MM-DD</code> format and toggle state.</li>
            <li>The output you saw versus the result you expected.</li>
          </ul>
        </div>
      </div>

      <AdSlot className="mt-10" />
    </div>
  );
}
