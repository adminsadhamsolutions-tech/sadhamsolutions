import { useEffect } from 'react';

const SITE = 'https://sadhamsolutions.com';

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}
const meta = (key: 'name' | 'property', name: string, value: string) =>
  setTag(`meta[${key}="${name}"]`, () => { const m = document.createElement('meta'); m.setAttribute(key, name); return m; }, 'content', value);

/** Sets title, description, canonical URL and optional structured data for a page. */
export function useSeo(title: string, description: string, path: string, jsonLd?: object) {
  const data = jsonLd ? JSON.stringify(jsonLd) : '';
  // During pre-rendering there is no browser, so hand the details to the build script.
  if (typeof window === 'undefined') (globalThis as { __seo?: unknown }).__seo = { title, description, path };
  useEffect(() => {
    document.title = title;
    meta('name', 'description', description);
    meta('property', 'og:title', title);
    meta('property', 'og:description', description);
    meta('property', 'og:url', SITE + path);
    setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; }, 'href', SITE + path);
    if (!data) return;
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = data;
    document.head.appendChild(s);
    return () => s.remove();
  }, [title, description, path, data]);
}
