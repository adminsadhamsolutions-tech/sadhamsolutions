import { PageShell } from '../components/PageShell';
import { caseStudies } from '../data/caseStudies';
import { useSeo } from '../hooks/useSeo';

export const CaseStudiesPage = () => {
  useSeo('Case Studies | Sadham Solutions', 'Websites and platforms Sadham Solutions has built for clients.', '/case-studies');
  return (
    <PageShell title="Case" gold="Studies" intro="Real projects and what we built for them.">
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {caseStudies.map((c) => (
          <article key={c.title} className="card rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">{c.category}</p>
            <h2 className="display mt-2 text-2xl font-semibold">{c.title}</h2>
            {c.need && <p className="mt-3"><strong>Need: </strong>{c.need}</p>}
            <p className="mt-3 leading-relaxed text-[var(--soft)]">{c.built}</p>
            {c.result && <p className="mt-3"><strong>Result: </strong>{c.result}</p>}
            <p className="mt-3 text-sm text-[var(--muted)]">{c.features.join(' · ')}</p>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-[var(--accent)]">Visit website →</a>
          </article>
        ))}
      </div>
    </PageShell>
  );
};
