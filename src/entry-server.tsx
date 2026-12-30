// Used only at build time to write real HTML for each page.
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

export function render(url: string) {
  const store = globalThis as { __seo?: unknown };
  store.__seo = undefined;
  const html = renderToString(<MemoryRouter initialEntries={[url]}><App /></MemoryRouter>);
  return { html, seo: store.__seo };
}
