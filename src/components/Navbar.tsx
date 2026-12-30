import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import logo from '../assets/logo-mark.png';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Portfolio', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const active = pathname === '/' ? `/${hash}` : pathname.startsWith('/blog') ? '/blog' : pathname.startsWith('/services') ? '/#services' : pathname;

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const select = () => setIsOpen(false);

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
        <Link to="/" onClick={select} className="flex shrink-0 items-center gap-3">
          <img src={logo} alt="Sadham Solutions" className="h-14 w-14 rounded-full" />
          <span className="display hidden text-xl font-extrabold text-[var(--accent)] sm:block">
            SADHAM <span className="text-[var(--ink)]">SOLUTIONS</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden h-full items-center gap-6 lg:flex xl:gap-12">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={select}
              className={`relative flex h-full items-center text-base font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-4 after:h-[3px] after:origin-left after:rounded-full after:bg-[#f8bd36] after:transition-transform after:duration-300 hover:text-[var(--accent)] hover:after:scale-x-100 ${
                active === item.href ? 'text-[var(--accent)] after:scale-x-100' : 'text-[var(--ink)] after:scale-x-0'
              }`}
            >
              {item.label}
            </Link>
          ))}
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
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={select}
              className={`block rounded-lg px-4 py-3 font-medium hover:bg-white/5 ${
                active === item.href ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="mt-3 block [clip-path:polygon(12px_0,100%_0,calc(100%-12px)_100%,0_100%)] bg-[#f8bd36] px-4 py-3 text-center font-semibold text-[#0b0d10]"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};