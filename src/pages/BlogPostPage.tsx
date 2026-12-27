import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AdSlot, RecommendedDisclosure } from '../components/ComplianceUI';
import { Link, useRouter } from '../components/Router';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { applyRouteSeo } from '../lib/seo';
import { canonicalUrl, SITE_NAME } from '../lib/siteConfig';
import { NotFoundPage } from './NotFoundPage';

const MODE_LABELS: Record<string, string> = {
  between: 'Open Days Between Dates Calculator',
  add: 'Open Add / Subtract Date Calculator',
  business: 'Open Business Days Calculator',
  countdown: 'Open Live Countdown Calculator',
};

export function BlogPostPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (!article) return;
    applyRouteSeo({
      path: `/blog/${article.slug}`,
      title: article.metaTitle,
      description: article.description,
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl(`/blog/${article.slug}`),
          },
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: canonicalUrl('/'),
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: canonicalUrl('/'),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: canonicalUrl('/blog') },
            {
              '@type': 'ListItem',
              position: 3,
              name: article.title,
              item: canonicalUrl(`/blog/${article.slug}`),
            },
          ],
        },
      ],
    });
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = getRelatedArticles(article);

  // Intercept internal anchor clicks inside article HTML so SPA routing stays seamless
  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest('a');
    if (!target) return;
    const href = target.getAttribute('href');
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <article className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-[#1E3A8A] hover:underline">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link to="/blog" className="hover:text-[#1E3A8A] hover:underline">
          Guides
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-700">{article.category}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Main Editorial Column */}
        <div className="lg:col-span-8">
          <header className="border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-slate-700">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedDate} className="font-mono tabular-nums">
                {article.publishedDate}
              </time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          <div
            className="article-prose mt-8"
            onClick={handleProseClick}
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />

          {/* Inline Action Box Linking to Matching Calculator Mode */}
          <div className="mt-12 flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Try This Calculation Live</h2>
              <p className="mt-1 text-sm text-slate-600">
                Run exact UTC calculations directly in the browser with no sign-up.
              </p>
            </div>
            <Link
              to={`/?mode=${article.calculatorMode}`}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172554]"
            >
              {MODE_LABELS[article.calculatorMode]}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A8A] hover:underline hover:underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all guides
            </Link>
          </div>
        </div>

        {/* Quiet Margin Sidebar */}
        <aside className="space-y-8 lg:col-span-4 lg:pt-2">
          <AdSlot className="min-h-[220px]" />

          <div className="border-t border-slate-200 pt-6">
            <h2 className="text-sm font-semibold text-slate-900">Related Guides</h2>
            <ul className="mt-4 space-y-5">
              {related.map((rel) => (
                <li key={rel.slug}>
                  <p className="text-xs text-slate-500">
                    {rel.category} · {rel.readTime}
                  </p>
                  <Link
                    to={`/blog/${rel.slug}`}
                    className="mt-1 block text-sm font-semibold leading-snug text-slate-900 hover:text-[#1E3A8A] hover:underline hover:underline-offset-4"
                  >
                    {rel.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-16">
        <RecommendedDisclosure />
      </div>
    </article>
  );
}
