import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import { services } from '../data/services';
import { useSeo } from '../hooks/useSeo';
import { track } from '../analytics';

// Starting prices come from src/data/services.ts, so change them there.
const options = services.flatMap((s) => s.pricing.map((p) => ({ service: s.title, ...p })));

export const QuotePage = () => {
  const [picked, setPicked] = useState<string[]>([]);
  useSeo('Website and App Cost Estimate | Sadham Solutions', 'Pick what you need and see starting prices for websites and apps.', '/quote');
  const chosen = options.filter((o) => picked.includes(o.title));
  const total = chosen.reduce((n, o) => n + Number(o.price.replace(/[^0-9]/g, '')), 0);
  const custom = chosen.some((o) => !/[0-9]/.test(o.price));
  const message = `Hello, I would like a quote for: ${chosen.map((o) => o.title).join(', ')}`;

  return (
    <PageShell title="Instant" gold="Estimate" intro="Select what you need. This shows starting prices only; the final price depends on your requirements.">
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {options.map((o) => {
          const on = picked.includes(o.title);
          return (
            <label key={o.title} className={`card flex cursor-pointer gap-4 rounded-2xl p-5 ${on ? '!border-[#f8bd36]' : ''}`}>
              <input type="checkbox" checked={on} onChange={() => setPicked(on ? picked.filter((x) => x !== o.title) : [...picked, o.title])} className="mt-1 h-5 w-5 accent-[#f8bd36]" />
              <span><strong className="display text-lg">{o.title}</strong><br /><span className="text-[var(--accent)]">{o.price}</span><br /><span className="text-sm text-[var(--muted)]">{o.details}</span></span>
            </label>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-8 rounded-2xl border border-[#f8bd36]/50 bg-[var(--surface)] p-6 text-center">
        {chosen.length === 0 ? <p>Select at least one item.</p> : (
          <>
            <p className="display text-3xl font-bold text-[var(--accent)]">{total > 0 ? `From ₹${total.toLocaleString('en-IN')}` : 'Custom pricing'}</p>
            {custom && total > 0 && <p className="text-[var(--muted)]">plus custom-priced items</p>}
            <a href={`https://wa.me/916362676484?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={() => track('quote_request')} className="btn-gold mt-5 inline-block rounded-xl px-8 py-4">Send on WhatsApp</a>
          </>
        )}
      </div>
    </PageShell>
  );
};
