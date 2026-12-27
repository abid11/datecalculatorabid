import { useEffect } from 'react';
import { Link } from '../components/Router';
import { applyRouteSeo } from '../lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    applyRouteSeo({
      path: typeof window !== 'undefined' ? window.location.pathname : '/404',
      title: 'Page Not Found — Date Calculator',
      description: 'The requested page could not be found on Date Calculator.',
      noIndex: true,
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-medium text-[#1E3A8A]">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
      <p className="mt-3 text-base text-slate-600">
        The address you visited does not exist. Head back to the calculator or browse all date
        calculation guides.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white hover:bg-[#172554]"
        >
          Open Calculator
        </Link>
        <Link
          to="/blog"
          className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Browse Guides
        </Link>
      </div>
    </div>
  );
}
