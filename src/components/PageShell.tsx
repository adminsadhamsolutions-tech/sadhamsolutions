import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LaserBackground } from './LaserBackground';

export const PageShell = ({ title, gold, intro, children }: { title: string; gold: string; intro: string; children: ReactNode }) => (
  <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] px-4 pb-20 pt-32 sm:px-8">
    <LaserBackground />
    <div className="relative mx-auto max-w-6xl">
      <h1 className="display text-center text-3xl font-bold sm:text-5xl">{title} <span className="gold-text">{gold}</span></h1>
      <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-[var(--soft)]">{intro}</p>
      {children}
      <div className="mt-14 flex flex-wrap justify-center gap-4">
        <Link to="/quote" className="btn-gold rounded-xl px-8 py-4">Get an Estimate</Link>
        <a href="https://wa.me/916362676484" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#f8bd36]/70 px-8 py-4 font-semibold">WhatsApp Us</a>
      </div>
    </div>
  </main>
);

export const Cards = ({ items }: { items: { title: string; text: string; to?: string }[] }) => (
  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((i) => {
      const body = (<><h2 className="display text-xl font-semibold">{i.title}</h2><p className="mt-2 leading-relaxed text-[var(--muted)]">{i.text}</p></>);
      return i.to
        ? <Link key={i.title} to={i.to} className="card rounded-2xl p-6">{body}</Link>
        : <div key={i.title} className="card rounded-2xl p-6">{body}</div>;
    })}
  </div>
);
