import React from 'react';
import { ArrowRight, Cloud, Code2, Database, Users, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HangingTags } from './HangingTags';
import devices from '../assets/hero-gold.jpg';
import { LaserBackground } from './LaserBackground';

const services = [
  { icon: Search, title: 'SEO Services', text: 'Get Found. Get Enquiries.', slug: 'seo' },
  { icon: Code2, title: 'Web Development', text: 'Modern. Responsive. Result-Driven.', slug: 'website-development' },
  { icon: Cloud, title: 'Custom Software', text: 'Built for Your Business Needs.', slug: 'custom-software' },
  { icon: Database, title: 'ERP Solutions', text: 'Manage. Automate. Grow.', slug: 'erp-solutions' },
  { icon: Users, title: 'CRM Systems', text: 'Build Stronger Customer Relationships.', slug: 'crm-systems' },
];

const words = ['SEO', 'Websites', 'Mobile Apps', 'ERP', 'CRM', 'Payroll', 'Billing', 'Custom Software'];

const delay = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

export const Hero: React.FC = () => (
  <section
    id="home"
    className="relative w-full overflow-hidden bg-[var(--bg)] pt-20 text-[var(--ink)] lg:pt-[76px]"
  >

    {/* background grid and gold glow */}
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
    <div className="animate-pulse pointer-events-none absolute -left-60 top-20 h-[600px] w-[600px] bg-[radial-gradient(circle,rgba(248,189,54,0.16),transparent_65%)]" />

    <LaserBackground />
    <HangingTags />

    <div className="relative mx-auto w-full [container-type:inline-size]">
      <div className="relative lg:min-h-[min(36cqw,calc(100vh-200px))]">
        <div className="relative z-10 px-5 pb-6 pt-12 sm:px-8 lg:pb-12 lg:pt-[clamp(32px,3.5vw,56px)] xl:px-[5vw]">
          <p className="rise inline-flex max-w-full items-center gap-2 border-y border-[#f8bd36]/60 bg-[#f8bd36]/[0.06] px-4 py-2 display text-xs font-semibold tracking-wide text-[var(--accent)] sm:text-base">
            <span className="animate-pulse">&gt;</span>
            <span>SEO, SOFTWARE &amp; DIGITAL SOLUTIONS_</span>
          </p>

          <h1 className="mt-5 display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] sm:text-[44px] lg:text-[clamp(34px,min(3.3vw,6vh),62px)]">
            <span className="rise block text-[var(--ink)]" style={delay(0.1)}>Building Digital</span>
            <span className="rise block text-[var(--ink)]" style={delay(0.2)}>Experiences That Move</span>
            <span className="rise block" style={delay(0.3)}>
              <span className="gold-text">
                Your Business Forward.
              </span>
            </span>
          </h1>

          <p className="rise mt-6 max-w-[560px] text-base leading-[1.75] text-[var(--soft)] lg:max-w-[40vw] lg:text-[clamp(15px,1.1vw,19px)]" style={delay(0.4)}>
            We design and develop powerful websites, custom software and business management
            solutions for clients anywhere in the world, with SEO built in so the right customers can find you.
          </p>

          <div className="rise mt-6 flex flex-col gap-4 sm:flex-row sm:gap-5" style={delay(0.5)}>
            <a
              href="#services"
              className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden text-lg 2xl:h-16 2xl:text-xl [clip-path:polygon(14px_0,100%_0,calc(100%-14px)_100%,0_100%)] bg-gradient-to-b from-[#ffc845] to-[#f3b12a] px-8 font-semibold text-[#0b0d10] shadow-[0_12px_32px_-12px_rgba(248,189,54,0.8)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="hidden pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/40" />
              <span className="relative">Explore Our Services</span>
              <ArrowRight size={19} className="relative transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center rounded-md text-lg 2xl:h-16 2xl:text-xl border border-[#f8bd36]/70 px-11 font-semibold transition duration-300 hover:-translate-y-1 hover:bg-[#f8bd36]/10"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="rise relative lg:absolute lg:right-0 lg:top-0 lg:w-[53%]">
          <div className="px-5 lg:pr-[4vw] lg:pt-10">
            <img
            src={devices}
            alt="Sadham Solutions code editor on a laptop with a phone, mug and growth chart"
              width={946}
              height={650}
            decoding="async"
            className="mx-auto h-auto max-h-[calc(100vh-250px)] min-h-[220px] w-auto max-w-full rounded-3xl border border-[#f8bd36]/30"
          />
          </div>
        </div>
      </div>

      {/* scrolling ticker */}
      <div className="relative overflow-hidden border-y border-[var(--line)] py-4">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {[...words, ...words].map((word, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  {word}
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#f8bd36]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* service cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 px-4 py-10 sm:gap-4 sm:px-8 lg:grid-cols-5 lg:py-16 xl:px-[5vw]">
        {services.map(({ icon: Icon, title, text, slug }, i) => (
          <div key={title} className="rise last:col-span-2 lg:last:col-span-1" style={delay(0.6 + i * 0.1)}>
            <Link to={`/services/${slug}`} className="group block h-full rounded-2xl border border-[var(--line)] bg-[var(--glass)] p-4 transition duration-300 hover:-translate-y-2 sm:p-5 hover:border-[#f8bd36]/60 hover:bg-[#f8bd36]/[0.07]">
              <span className="inline-flex rounded-xl bg-[#f8bd36]/10 p-3 text-[var(--accent)] transition duration-300 group-hover:bg-[#f8bd36] group-hover:text-[#0b0d10]">
                <Icon size={28} strokeWidth={1.8} />
              </span>
              <h3 className="mt-4 display text-base font-semibold text-[var(--accent)] sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{text}</p>
            </Link>
          </div>
        ))}
      </div>
      {/* tagline strip */}
      <div className="relative flex flex-col items-center gap-3 border-t border-[#f8bd36]/30 px-5 py-5 text-center sm:flex-row sm:justify-between sm:px-8 xl:px-[5vw]">
        <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
          {'// TECHNOLOGY × INNOVATION × YOUR SUCCESS'}
        </p>
        <p className="display text-lg text-[var(--accent)]">Turn Your Ideas Into Reality</p>
      </div>
    </div>
  </section>
);

export default Hero;