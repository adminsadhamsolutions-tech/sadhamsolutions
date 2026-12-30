import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import logo from '../assets/logo-mark.png';

type SubLink = { label: string; href: string };
type NavItem = {
  label: string;
  href: string;
  children?: SubLink[];
  buttonLabel?: string;
  buttonHref?: string;
};

const serviceLinks: SubLink[] = [
  { label: 'SEO Services', href: '/services/seo' },
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'Mobile App Development', href: '/services/app-development' },
  { label: 'ERP Solutions', href: '/services/erp-solutions' },
  { label: 'CRM Systems', href: '/services/crm-systems' },
];

const companyLinks: SubLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about' },
  { label: 'Portfolio', href: '/projects' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Industries', href: '/industries' },
  { label: 'Get Estimate', href: '/quote' },
  { label: 'Hosur Services', href: '/hosur' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/#services',
    children: serviceLinks,
    buttonLabel: 'All Services',
    buttonHref: '/#services',
  },
  { label: 'About', href: '/#about' },
  {
    label: 'Company',
    href: '/#about',
    children: companyLinks,
    buttonLabel: 'Contact Us',
    buttonHref: '/#contact',
  },
  { label: 'Portfolio', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

const buttonClass =
  'flex w-full items-center justify-center gap-2 [clip-path:polygon(10px_0,100%_0,calc(100%-10px)_100%,0_100%)] bg-gradient-to-b from-[#ffc845] to-[#f3b12a] px-4 py-2.5 text-sm font-semibold text-[#0b0d10] transition hover:brightness-110';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [desktopOpenKey, setDesktopOpenKey] = useState<string | null>(null);
  const [mobileOpenKey, setMobileOpenKey] = useState<string | null>(null);
  const { pathname, hash } = useLocation();
  const active =
    pathname === '/'
      ? `/${hash}`
      : pathname.startsWith('/blog')
        ? '/blog'
        : pathname.startsWith('/services')
          ? '/#services'
          : pathname;

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close everything when the route changes.
  useEffect(() => {
    setIsOpen(false);
    setDesktopOpenKey(null);
    setMobileOpenKey(null);
  }, [pathname, hash]);

  const closeAll = () => {
    setIsOpen(false);
    setDesktopOpenKey(null);
    setMobileOpenKey(null);
  };

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-[#f8bd36]/25 bg-[var(--bg)] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'border-[var(--line)] bg-[var(--bg)]'
      }`}
    >
      <div className="mx-auto flex h-20 w-full items-center justify-between px-5 sm:px-8 lg:h-[76px] xl:px-[5vw]">
        {/* LOGO */}
        <Link to="/" onClick={closeAll} className="flex shrink-0 items-center gap-3">
          <img src={logo} alt="Sadham Solutions" className="h-14 w-14 rounded-full" />
          <span className="display hidden text-xl font-extrabold text-[var(--accent)] sm:block">
            SADHAM <span className="text-[var(--ink)]">SOLUTIONS</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden h-full items-center gap-6 lg:flex xl:gap-10">
          {navItems.map((item) => {
            const isActive = active === item.href;
            const isOpenDesktop = desktopOpenKey === item.label;

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className={`relative flex h-full items-center text-base font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-4 after:h-[3px] after:origin-left after:rounded-full after:bg-[#f8bd36] after:transition-transform after:duration-300 hover:text-[var(--accent)] hover:after:scale-x-100 ${
                    isActive ? 'text-[var(--accent)] after:scale-x-100' : 'text-[var(--ink)] after:scale-x-0'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative flex h-full items-center"
                onMouseEnter={() => setDesktopOpenKey(item.label)}
                onMouseLeave={() => setDesktopOpenKey(null)}
              >
                <Link
                  to={item.href}
                  onClick={closeAll}
                  className={`relative flex h-full items-center gap-1 text-base font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-4 after:h-[3px] after:origin-left after:rounded-full after:bg-[#f8bd36] after:transition-transform after:duration-300 hover:text-[var(--accent)] hover:after:scale-x-100 ${
                    isActive || isOpenDesktop
                      ? 'text-[var(--accent)] after:scale-x-100'
                      : 'text-[var(--ink)] after:scale-x-0'
                  }`}
                >
                  {item.label}
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} menu`}
                    aria-expanded={isOpenDesktop}
                    onClick={(e) => {
                      e.preventDefault();
                      setDesktopOpenKey(isOpenDesktop ? null : item.label);
                    }}
                    className="ml-0.5 rounded p-0.5 hover:text-[var(--accent)]"
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${isOpenDesktop ? 'rotate-180' : ''}`}
                    />
                  </button>
                </Link>

                {/* Dropdown panel. pt-4 keeps the hover area continuous. */}
                <div
                  className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-200 ${
                    isOpenDesktop ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="rounded-xl border border-[#f8bd36]/25 bg-[var(--bg)] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                    <ul className="max-h-[60vh] space-y-1 overflow-y-auto">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.href}
                            onClick={closeAll}
                            className="block rounded-lg px-4 py-2.5 text-[var(--ink)] transition hover:bg-[#f8bd36]/10 hover:text-[var(--accent)]"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {item.buttonLabel && item.buttonHref && (
                      <div className="mt-3 border-t border-[var(--line)] pt-3">
                        <Link to={item.buttonHref} onClick={closeAll} className={buttonClass}>
                          {item.buttonLabel} <ArrowRight size={16} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="ml-auto mr-2 lg:mx-0">
          <ThemeToggle />
        </div>

        {/* CTA - DESKTOP */}
        <a
          href="/#contact"
          className="hidden h-12 items-center gap-3 [clip-path:polygon(12px_0,100%_0,calc(100%-12px)_100%,0_100%)] bg-gradient-to-b from-[#ffc845] to-[#f3b12a] px-6 text-base font-semibold text-[#0b0d10] transition hover:brightness-110 lg:inline-flex"
        >
          Get Started <ArrowRight size={19} />
        </a>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-[var(--ink)] hover:text-[var(--accent)] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto border-t border-[var(--line)] bg-[var(--bg)] px-5 py-4 lg:hidden">
          {navItems.map((item) => {
            const isActive = active === item.href;

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className={`block rounded-lg px-4 py-3 font-medium hover:bg-white/5 ${
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isExpanded = mobileOpenKey === item.label;

            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => setMobileOpenKey(isExpanded ? null : item.label)}
                  aria-expanded={isExpanded}
                  className={`flex w-full items-center justify-between rounded-lg px-4 py-3 font-medium hover:bg-white/5 ${
                    isActive || isExpanded ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>

                {isExpanded && (
                  <div className="mb-2 ml-3 border-l border-[#f8bd36]/30 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={closeAll}
                        className="block rounded-lg px-4 py-2.5 text-[var(--muted)] hover:bg-white/5 hover:text-[var(--accent)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                    {item.buttonLabel && item.buttonHref && (
                      <Link
                        to={item.buttonHref}
                        onClick={closeAll}
                        className={`mt-2 ${buttonClass}`}
                      >
                        {item.buttonLabel} <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <a
            href="/#contact"
            onClick={closeAll}
            className="mt-3 block [clip-path:polygon(12px_0,100%_0,calc(100%-12px)_100%,0_100%)] bg-[#f8bd36] px-4 py-3 text-center font-semibold text-[#0b0d10]"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};