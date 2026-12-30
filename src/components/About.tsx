import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle, Users, Zap } from 'lucide-react';
import { LaserBackground } from './LaserBackground';

const features = [
  { icon: CheckCircle, title: 'Proven Track Record', description: '24+ successful projects completed for clients worldwide' },
  { icon: Users, title: 'Expert Team', description: 'Dedicated professionals with industry expertise and passion' },
  { icon: Award, title: 'Quality Assured', description: 'Premium quality standards in every project we deliver' },
  { icon: Zap, title: 'Fast Delivery', description: 'Efficient processes ensuring timely project completion' },
];

const stats = [
  { value: 4, suffix: '+', label: 'Years Experience', wide: false },
  { value: 24, suffix: '+', label: 'Projects Done', wide: false },
  { value: 98, suffix: '%', label: 'Client Satisfaction Rate', wide: true },
];

const ease = [0.22, 1, 0.36, 1] as const;

const CountUp: React.FC<{ to: number; suffix: string }> = ({ to, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: reduceMotion ? 0 : 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => (
  <section
    id="about"
    className="relative scroll-mt-20 overflow-hidden bg-[var(--bg)] px-4 py-16 text-[var(--ink)] sm:px-6 lg:scroll-mt-24 lg:px-8 xl:px-[5vw] lg:py-20"
  >

    <LaserBackground />

    <div className="pointer-events-none absolute -right-40 top-10 h-[600px] w-[600px] bg-[radial-gradient(circle,rgba(248,189,54,0.14),transparent_65%)]" />

    <div className="relative mx-auto grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-20">
      {/* Left content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease }}
      >
        <p className="inline-flex items-center gap-3 rounded-full border border-[#f8bd36]/30 bg-[var(--glass)] px-5 py-2 text-sm tracking-[0.14em]">
          <span className="h-2 w-2 rounded-full bg-[#f8bd36]" />
          ABOUT US
        </p>

        <h2 className="mt-6 display text-4xl font-bold leading-[1.15] sm:text-4xl lg:text-5xl">
          Why Choose{' '}
          <span className="gold-text">
            Sadham Solutions?
          </span>
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-[var(--soft)]">
          From websites and software to SEO and digital marketing, Sadham Solutions is a trusted partner
          for businesses of all sizes. Our commitment to excellence, innovation and customer
          satisfaction drives everything we do.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-[var(--soft)]">
          We believe in building long-term relationships with our clients by delivering results
          that exceed expectations and drive real business growth.
        </p>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i, ease }}
            >
              <div className="group h-full rounded-2xl border border-[var(--line)] bg-[var(--glass)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#f8bd36]/60">
                <span className="inline-flex rounded-xl bg-[#f8bd36]/10 p-2.5 text-[var(--accent)] transition-colors group-hover:bg-[#f8bd36] group-hover:text-[#0b0d10]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-3 display text-xl font-semibold">{title}</h3>
                <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {stats.map(({ value, suffix, label, wide }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 * i, ease }}
            className={wide ? 'col-span-2' : ''}
          >
            <div
              className={`h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-2 sm:p-10 ${
                wide
                  ? 'bg-gradient-to-br from-[#ffd25e] to-[#eda71e] text-[#0b0d10]'
                  : 'border border-[#f8bd36]/30 bg-[var(--surface)]'
              }`}
            >
              <p className={`display text-4xl font-bold sm:text-5xl ${wide ? '' : 'text-[var(--accent)]'}`}>
                <CountUp to={value} suffix={suffix} />
              </p>
              <p className="mt-3 text-lg sm:text-xl">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);