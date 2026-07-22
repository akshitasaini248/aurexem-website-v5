'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4">
      <div
        className={`w-full max-w-6xl flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300 ${
          scrolled ? 'glass shadow-lg shadow-black/40' : 'bg-transparent'
        }`}
      >
        <Link href="/" className="text-lg font-semibold tracking-tight">
          AUR<span className="text-gradient">EX</span>EM
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-1.5 py-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-sm text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          <Sparkles size={14} />
          Get a Quote
        </Link>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="absolute top-20 inset-x-4 glass rounded-2xl p-4 flex flex-col gap-1 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-4 py-3 text-sm font-medium text-white"
          >
            <Sparkles size={14} />
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
