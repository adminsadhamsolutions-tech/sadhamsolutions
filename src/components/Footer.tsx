import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../assets/logo-mark.png';

const EMAIL = 'admin@sadhamsolutions.com';

// Add your real page links here. Empty ones stay hidden.
const socialLinks = [
  { label: 'Facebook', href: '' },
  { label: 'Instagram', href: '' },
  { label: 'LinkedIn', href: '' },
  { label: 'X', href: '' },
];

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'SEO Services', href: '/services/seo' },
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Mobile App Development', href: '/services/app-development' },
      { label: 'ERP Solutions', href: '/services/erp-solutions' },
      { label: 'CRM Systems', href: '/services/crm-systems' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/#about' },
      { label: 'Portfolio', href: '/projects' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Industries', href: '/industries' },
      { label: 'Get Estimate', href: '/quote' },
      { label: 'Hosur Services', href: '/hosur' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
];

const heading = "display mb-5 text-lg font-bold text-[var(--accent)]";
const link = 'text-[var(--muted)] transition hover:text-[var(--accent)]';

export const Footer: React.FC = () => (
  <footer className="relative border-t border-[#f8bd36]/40 bg-[var(--bg)] text-[var(--ink)]">
    <div className="px-4 sm:px-6 lg:px-8 xl:px-[5vw]">
      <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-16 w-auto" />
            <span className="display text-2xl font-bold">
              Sadham <span className="text-[var(--accent)]">Solutions</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-[var(--muted)]">
            SEO, websites, software and digital solutions for businesses worldwide.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks
              .filter((s) => s.href)
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm transition hover:border-[#f8bd36] hover:text-[var(--accent)]">
                  {s.label}
                </a>
              ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h4 className={heading}>{column.title}</h4>
            <ul className="space-y-3">
              {column.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className={link}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className={heading}>Get In Touch</h4>
          <ul className="space-y-4">
            <li>
              <a href="tel:+916362676484" className={`${link} flex items-center gap-3`}>
                <Phone size={18} className="shrink-0 text-[var(--accent)]" /> +91 63626 76484
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={`${link} flex items-center gap-3 break-all`}>
                <Mail size={18} className="shrink-0 text-[var(--accent)]" /> {EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3 text-[var(--muted)]">
              <MapPin size={18} className="shrink-0 text-[var(--accent)]" /> Hosur, India. Serving clients worldwide.
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] pb-24 pt-6 text-center sm:flex-row">
        <p className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Sadham Solutions. All rights reserved.
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 rounded-full border border-[#f8bd36]/50 px-5 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[#f8bd36] hover:text-[#0b0d10]"
        >
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </div>
  </footer>
);