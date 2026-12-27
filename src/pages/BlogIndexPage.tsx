import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AdSlot } from '../components/ComplianceUI';
import { Link } from '../components/Router';
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { applyRouteSeo } from '../lib/seo';
import { canonicalUrl } from '../lib/siteConfig';

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    applyRouteSeo({
      path: '/blog',
      title: 'Date Calculation Guides & Calendar Reference | Date Calculator',
      description:
        'Ten practical guides covering days between dates, business-day counting, leap year rules, inclusive vs exclusive ranges, due dates, and countdown planning.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Date Calculation Guides & Calendar Reference',
          url: canonicalUrl('/blog'),
          description:
            'Ten practical guides covering days between dates, business-day counting, leap year rules, inclusive vs exclusive ranges, due dates, and countdown planning.',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: canonicalUrl('/blog') },
          ],
        },
      ],
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-[#1E3A8A] hover:underline">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-700">Guides</span>
      </nav>

      <header className="mt-4 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Date Calculation Guides
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Worked examples, calendar references, and scheduling methods for days between dates,
          business-day deadlines, leap years, and countdown planning.
        </p>
      </header>

      {/* Interactive Filter & Search Controls */}
      <div className="mt-8 flex flex-col gap-4 border-y border-slate-200 py-4 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter guides by topic"
          className="flex gap-1 overflow-x-auto pb-1 md:pb-0"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  active
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search guides"
            className="min-h-[40px] w-full rounded-md border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
          />
        </div>
      </div>

      {/* Article List */}
      {filtered.length > 0 ? (
        <div className="mt-8 divide-y divide-slate-200">
          {filtered.map((article) => (
            <article key={article.slug} className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 md:col-span-3 md:flex-col md:items-start md:gap-1 md:pt-1">
                <span className="font-medium text-slate-700">{article.category}</span>
                <span aria-hidden="true" className="md:hidden">·</span>
                <span className="font-mono tabular-nums">{article.publishedDate}</span>
                <span aria-hidden="true" className="md:hidden">·</span>
                <span>{article.readTime}</span>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="hover:text-[#1E3A8A] hover:underline hover:underline-offset-4"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {article.excerpt}
                </p>
                <Link
                  to={`/blog/${article.slug}`}
                  className="mt-3 inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline hover:underline-offset-4"
                >
                  Read full guide
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-md border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">No guides match your current search filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-4 inline-flex min-h-[38px] items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      )}

      <AdSlot className="mt-12" />
    </div>
  );
}
