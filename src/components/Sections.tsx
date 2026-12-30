import { motion } from 'framer-motion';

const steps = [
  { title: 'Discover', text: 'We learn about your business, customers and goals on a call or chat, wherever you are.' },
  { title: 'Plan & Design', text: 'You see the page plan and design, and we agree scope and price before building.' },
  { title: 'Build & Test', text: 'We develop in stages, share progress and test on phones and desktops.' },
  { title: 'Launch & Grow', text: 'We go live, set up SEO and support you as your needs change.' },
];

const faqs = [
  { q: 'Do you work with clients outside India?', a: 'Yes. We work with clients worldwide using calls, WhatsApp and email.' },
  { q: 'How much does a website cost?', a: 'Landing pages start from ₹3000, dynamic websites from ₹6000 and online stores from ₹12000. Custom software is quoted after we understand your needs.' },
  { q: 'Is SEO included?', a: 'Websites are built with an SEO-friendly structure. Ongoing SEO is a separate service.' },
  { q: 'Can you promise the first place on Google?', a: 'No honest company can. We improve your site and content and report what changes.' },
  { q: 'Do you support the project after launch?', a: 'Yes, we offer maintenance, updates and bug fixes.' },
];

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

export const Process = () => (
  <section id="process" className="bg-[var(--bg)] px-4 py-16 sm:px-8 xl:px-[5vw]">
    <h2 className="display text-center text-3xl font-bold sm:text-4xl">How We <span className="gold-text">Work</span></h2>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <motion.div key={s.title} {...reveal(i)}>
          <div className="card h-full rounded-2xl p-6">
            <span className="display text-3xl font-bold text-[var(--accent)]">0{i + 1}</span>
            <h3 className="display mt-3 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">{s.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export const Faq = () => (
  <section id="faq" className="bg-[var(--bg)] px-4 py-16 sm:px-8">
    <h2 className="display text-center text-3xl font-bold sm:text-4xl">Common <span className="gold-text">Questions</span></h2>
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {faqs.map((f, i) => (
        <motion.details key={f.q} {...reveal(i)} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 open:border-[#f8bd36]/60">
          <summary className="display cursor-pointer text-lg font-semibold">{f.q}</summary>
          <p className="mt-3 leading-relaxed text-[var(--soft)]">{f.a}</p>
        </motion.details>
      ))}
    </div>
  </section>
);
