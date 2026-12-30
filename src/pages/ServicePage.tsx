import { Link, Navigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { LaserBackground } from '../components/LaserBackground';
import { photo, services, type Service } from '../data/services';
import { useSeo } from '../hooks/useSeo';

const View = ({ s }: { s: Service }) => {
  useSeo(`${s.title} for Businesses Worldwide | Sadham Solutions`, s.description, `/services/${s.slug}`, {
    '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.description,
    areaServed: 'Worldwide', provider: { '@type': 'LocalBusiness', name: 'Sadham Solutions', telephone: '+91 63626 76484' },
  });
  return (
    <main className="relative overflow-hidden bg-[var(--bg)] px-4 pb-20 pt-32 sm:px-8 xl:px-[5vw]">
      <LaserBackground />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="rise">
            <Link to="/#services" className="text-sm font-semibold text-[var(--accent)]">← All services</Link>
            <h1 className="display mt-4 text-4xl font-extrabold sm:text-5xl"><span className="gold-text">{s.title}</span></h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--soft)]">{s.description}</p>
            <ul className="mt-6 space-y-3">
              {s.points.map((p) => <li key={p} className="flex gap-3"><CheckCircle2 className="shrink-0 text-[var(--accent)]" />{p}</li>)}
            </ul>
            <a href={`https://wa.me/916362676484?text=${encodeURIComponent(`I am interested in ${s.title}`)}`} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8 inline-block rounded-xl px-8 py-4">Enquire on WhatsApp</a>
          </div>
          <img src={photo(s.image)} alt={s.title} className="rise w-full rounded-3xl border border-[#f8bd36]/30" />
        </div>
        {s.pricing.length > 0 && (
          <section className="mt-20">
            <h2 className="display mb-8 text-center text-3xl font-extrabold">Pricing</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {s.pricing.map((p) => (
                <div key={p.title} className="card rounded-2xl p-6">
                  <h3 className="display text-lg font-bold">{p.title}</h3>
                  <p className="mt-3 text-2xl font-extrabold text-[var(--accent)]">{p.price}</p>
                  <p className="mt-3 text-[var(--muted)]">{p.details}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export const ServicePage = () => {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  return s ? <View key={s.slug} s={s} /> : <Navigate to="/" replace />;
};
