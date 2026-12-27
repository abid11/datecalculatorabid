import { useEffect, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { DateCalculatorTool, type CalculatorMode } from '../components/DateCalculatorTool';
import { AdSlot, RecommendedDisclosure } from '../components/ComplianceUI';
import { Link, useRouter } from '../components/Router';
import { ALL_ARTICLES } from '../data/articles';
import { applyRouteSeo } from '../lib/seo';
import { canonicalUrl, HOME_FAQS, SITE_NAME } from '../lib/siteConfig';

function parseModeParam(search: string): CalculatorMode {
  const params = new URLSearchParams(search);
  const mode = params.get('mode');
  if (mode === 'between' || mode === 'add' || mode === 'business' || mode === 'countdown') {
    return mode;
  }
  return 'between';
}

export function HomePage() {
  const { search, navigate } = useRouter();
  const [activeMode, setActiveMode] = useState<CalculatorMode>(() => parseModeParam(search));
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setActiveMode(parseModeParam(search));
  }, [search]);

  useEffect(() => {
    applyRouteSeo({
      path: '/',
      title: 'Date Calculator — Days Between Dates & Add/Subtract Days',
      description:
        'Free UTC date calculator to count days between dates, add or subtract days, weeks, months, or years, calculate business days, and track live countdowns.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: `${SITE_NAME} — Days Between Dates & Add/Subtract Days`,
          url: canonicalUrl('/'),
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          description:
            'Free timezone-safe UTC date calculator to count days between dates, add or subtract days, weeks, months, or years, calculate business days, and track live countdowns.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    });
  }, []);

  const handleModeChange = (mode: CalculatorMode) => {
    setActiveMode(mode);
    const nextUrl = mode === 'between' ? '/' : `/?mode=${mode}`;
    navigate(nextUrl, { replace: true });
  };

  const featuredGuides = ALL_ARTICLES.slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Compact Hero + Tool Above the Fold */}
      <div className="mb-6 max-w-3xl">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.65rem)] font-bold leading-[1.15] tracking-tight text-slate-900">
          Date Calculator — Days Between Dates &amp; Add/Subtract Days
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-600">
          Timezone-safe UTC date arithmetic in your browser. Calculate exact day spans, business
          days without weekends, calendar offsets, and live countdowns—no sign-up required.
        </p>
      </div>

      <DateCalculatorTool activeMode={activeMode} onModeChange={handleModeChange} />

      {/* Subtle Labelled AdSense Placeholder */}
      <AdSlot className="my-12" />

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="border-t border-slate-200 pt-12">
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            How It Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Every result uses UTC midnight timestamps so Daylight Saving Time transitions never
            introduce off-by-one day errors.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs font-medium text-[#1E3A8A]">01.</p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">Pick dates or presets</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Select a start and end date or tap quick presets like Today, +30 days, or +90 days.
              Toggle end-date inclusion to switch between elapsed intervals and inclusive day counts.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-[#1E3A8A]">02.</p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">Compute in UTC</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Each calendar day is treated as exactly 86,400,000 milliseconds. Business-day modes
              skip Saturdays and Sundays automatically, and month shifts clamp cleanly at month end.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-[#1E3A8A]">03.</p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">Copy and share clearly</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Copy a plain-text breakdown containing total days, weeks + days, business days, and
              hours/minutes straight into emails, invoices, or project schedules.
            </p>
          </div>
        </div>
      </section>

      {/* Related Tools & Practical Guides */}
      <section aria-labelledby="related-tools-heading" className="mt-16 border-t border-slate-200 pt-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="related-tools-heading"
              className="text-2xl font-semibold tracking-tight text-slate-900"
            >
              Related Tools &amp; Guides
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Jump straight to a dedicated calculation mode or read our practical date references.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#1E3A8A] hover:underline hover:underline-offset-4"
          >
            Browse all 10 guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Days Between Dates',
              desc: 'Total days, weeks + days, years/months/days, weekdays, hours, and minutes.',
              mode: 'between' as CalculatorMode,
            },
            {
              title: 'Add / Subtract Date',
              desc: 'Shift any date by years, months, weeks, or days with month-end safety.',
              mode: 'add' as CalculatorMode,
            },
            {
              title: 'Business Days Add',
              desc: 'Advance or step back by Monday–Friday working days while skipping weekends.',
              mode: 'business' as CalculatorMode,
            },
            {
              title: 'Live Countdown',
              desc: 'Track remaining days, hours, minutes, and seconds to 00:00 UTC.',
              mode: 'countdown' as CalculatorMode,
            },
          ].map((tool) => (
            <button
              key={tool.mode}
              type="button"
              onClick={() => {
                handleModeChange(tool.mode);
                const el = document.getElementById('calculator');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="group rounded-md border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#1E3A8A]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                {tool.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.desc}</p>
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 md:grid-cols-2">
          {featuredGuides.map((article) => (
            <article key={article.slug} className="group">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900">
                <Link
                  to={`/blog/${article.slug}`}
                  className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section aria-labelledby="faq-heading" className="mt-16 border-t border-slate-200 pt-12">
        <div className="max-w-3xl">
          <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Clear answers about UTC date math, inclusive counting, business days, and privacy.
          </p>

          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-slate-900 transition-colors hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Affiliate / Recommended Disclosure Placeholder */}
      <div className="mt-16">
        <RecommendedDisclosure />
      </div>
    </div>
  );
}
