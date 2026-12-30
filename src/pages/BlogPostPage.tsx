import { Link, Navigate, useParams } from 'react-router-dom';
import { posts, type Post } from '../data/posts';
import { useSeo } from '../hooks/useSeo';

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const View = ({ p }: { p: Post }) => {
  useSeo(`${p.title} | Sadham Solutions`, p.excerpt, `/blog/${p.slug}`, {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt,
    datePublished: p.date, author: { '@type': 'Organization', name: 'Sadham Solutions' },
  });
  return (
    <main className="bg-[var(--bg)] px-4 pb-20 pt-32">
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="text-sm font-semibold text-[var(--accent)]">← All guides</Link>
        <h1 className="display mt-4 text-4xl font-extrabold sm:text-5xl"><span className="gold-text">{p.title}</span></h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{p.excerpt}</p>
        <nav aria-label="In this guide" className="mt-8 rounded-2xl border border-[#f8bd36]/40 bg-[var(--surface)] p-6">
          <p className="display font-bold">In this guide</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {p.sections.map((s) => <li key={s.heading}><a href={`#${anchor(s.heading)}`} className="hover:text-[var(--accent)]">{s.heading}</a></li>)}
          </ol>
        </nav>
        {p.sections.map((s) => (
          <section key={s.heading} id={anchor(s.heading)} className="mt-10 scroll-mt-28">
            <h2 className="display text-2xl font-bold">{s.heading}</h2>
            {s.body.map((t) => <p key={t} className="mt-3 text-lg leading-8 text-[var(--soft)]">{t}</p>)}
          </section>
        ))}
        <Link to="/#contact" className="btn-gold mt-12 inline-block rounded-xl px-8 py-4">Talk to us</Link>
      </article>
    </main>
  );
};

export const BlogPostPage = () => {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  return p ? <View key={p.slug} p={p} /> : <Navigate to="/blog" replace />;
};
