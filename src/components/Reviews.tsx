import { reviews } from '../data/reviews';

export const Reviews = () =>
  reviews.length === 0 ? null : (
    <section id="reviews" className="bg-[var(--bg)] px-4 py-16 sm:px-8 xl:px-[5vw]">
      <h2 className="display text-center text-3xl font-bold sm:text-4xl">What Clients <span className="gold-text">Say</span></h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name + r.business} className="card m-0 rounded-2xl p-6">
            <blockquote className="m-0 leading-relaxed text-[var(--soft)]">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm"><strong>{r.name}</strong><br /><span className="text-[var(--muted)]">{r.business}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
