// Google Analytics 4. Put VITE_GA_ID=G-XXXXXXXXXX in a .env file (and in your hosting settings).
// Nothing loads while the ID is empty.
const ID = import.meta.env.VITE_GA_ID as string | undefined;
type W = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function initAnalytics() {
  const w = window as W;
  if (!ID || w.gtag) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(s);
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', ID, { send_page_view: false });
}

export const track = (event: string, params: Record<string, string> = {}) => (window as W).gtag?.('event', event, params);

/** Counts clicks on phone, WhatsApp and email links anywhere on the site. */
export function trackContactClicks() {
  const onClick = (e: MouseEvent) => {
    const href = (e.target as Element).closest?.('a')?.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('click_call');
    else if (href.includes('wa.me')) track('click_whatsapp');
    else if (href.startsWith('mailto:')) track('click_email');
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
