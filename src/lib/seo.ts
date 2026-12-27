import { canonicalUrl, SITE_NAME } from './siteConfig';

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
  noIndex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(schemas: Record<string, unknown>[]): void {
  let el = document.getElementById('route-jsonld') as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'route-jsonld';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
}

export function applyRouteSeo(config: RouteSeoConfig): void {
  const url = canonicalUrl(config.path);
  document.title = config.title;

  setMetaTag('name', 'description', config.description);
  setMetaTag('name', 'robots', config.noIndex ? 'noindex, follow' : 'index, follow');
  setCanonicalLink(url);

  // OpenGraph
  setMetaTag('property', 'og:type', config.ogType ?? 'website');
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:url', url);
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);

  // Twitter
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);

  if (config.jsonLd && config.jsonLd.length > 0) {
    setJsonLd(config.jsonLd);
  }
}
