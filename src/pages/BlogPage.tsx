import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LaserBackground } from '../components/LaserBackground';
import { posts } from '../data/posts';
import { useSeo } from '../hooks/useSeo';

const categories = ['All', ...new Set(posts.map((p) => p.category))];

export const BlogPage = () => {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(12);
  useSeo('Blog and Guides: SEO, Websites, ERP, CRM | Sadham Solutions', 'Plain guides on SEO, websites, web apps, ERP and CRM for small businesses.', '/blog');
  const list = posts.filter((p) => (cat === 'All' || p.category === cat) && `${p.title} ${p.excerpt}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] px-4 pb-20 pt-32 sm:px-8">
      <LaserBackground />
      <div className="relative mx-auto max-w-6xl">
        <h1 className="display text-center text-4xl font-extrabold sm:text-5xl">Blog &amp; <span className="gold-text">Guides</span></h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--muted)]">Clear answers about SEO, websites and business software.</p>
        <div className="my-10 flex flex-wrap items-center justify-center gap-3">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => { setCat(c); setShown(12); }} aria-pressed={c === cat}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${c === cat ? 'btn-gold' : 'border border-[var(--line)]'}`}>{c}</button>
          ))}
          <input type="search" aria-label="Search guides" placeholder="Search guides" value={query} onChange={(e) => setQuery(e.target.value)}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 text-[var(--ink)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, shown).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="card rise flex flex-col rounded-2xl p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">{p.category}</span>
              <h2 className="display mt-3 text-2xl font-bold">{p.title}</h2>
              <p className="mt-3 flex-1 text-[var(--muted)]">{p.excerpt}</p>
              <span className="mt-5 text-sm font-semibold text-[var(--accent)]">Read guide →</span>
            </Link>
          ))}
        </div>
        {shown < list.length && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShown(shown + 12)} className="btn-gold rounded-xl px-8 py-3">Show more guides</button>
          </div>
        )}
        {list.length === 0 && <p className="text-center text-[var(--muted)]">No guide matches. Try another word.</p>}
      </div>
    </main>
  );
};
