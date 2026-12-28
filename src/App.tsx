import { useState } from 'react';
import { CookieBanner } from './components/ComplianceUI';
import { Layout } from './components/Layout';
import { RouterProvider, useRouter } from './components/Router';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, PrivacyPage } from './pages/InfoPages';
import { NotFoundPage } from './pages/NotFoundPage';

function AppRoutes({ onOpenCookiePrefs }: { onOpenCookiePrefs: () => void }) {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/blog') return <BlogIndexPage />;
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    if (slug && !slug.includes('/')) {
      return <BlogPostPage slug={slug} />;
    }
    return <NotFoundPage />;
  }
  if (path === '/about') return <AboutPage />;
  if (path === '/privacy') return <PrivacyPage onOpenCookiePrefs={onOpenCookiePrefs} />;
  if (path === '/contact') return <ContactPage />;
  return <NotFoundPage />;
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [forceCookieBanner, setForceCookieBanner] = useState(false);

  return (
    <RouterProvider initialPath={initialPath}>
      <Layout onOpenCookiePrefs={() => setForceCookieBanner(true)}>
        <AppRoutes onOpenCookiePrefs={() => setForceCookieBanner(true)} />
      </Layout>
      <CookieBanner
        forceOpen={forceCookieBanner}
        onCloseForce={() => setForceCookieBanner(false)}
      />
    </RouterProvider>
  );
}
