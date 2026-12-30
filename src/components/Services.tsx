import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LaserBackground } from './LaserBackground';
import { photo, services } from '../data/services';

export const Services = () => (
  <section id="services" className="relative scroll-mt-24 overflow-hidden bg-[var(--bg)] px-4 py-20 sm:px-8 xl:px-[5vw]">
    <LaserBackground />
    <div className="relative">
      <div className="mb-14 text-center">
        <p className="inline-block rounded-full border border-[#f8bd36]/40 px-5 py-2 text-xs font-semibold tracking-[0.16em]">WHAT WE DO</p>
        <h2 className="display mt-6 text-4xl font-extrabold sm:text-5xl">Services That <span className="gold-text">Power Your Growth</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)]">SEO, websites, apps and business software. We design, build and support it all.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <motion.div key={s.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}>
            <Link to={`/services/${s.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-2xl">
              <div className="aspect-[14/9] overflow-hidden bg-[#1b1f29]">
                <img src={photo(s.image)} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="display text-xl font-bold group-hover:text-[var(--accent)]">{s.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-[var(--muted)]">{s.description}</p>
                <span className="mt-4 text-sm font-semibold text-[var(--accent)]">Learn More →</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
