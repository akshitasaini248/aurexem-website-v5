import Link from 'next/link';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-base-border bg-base-black">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-lg font-semibold tracking-tight mb-3">
            AUR<span className="text-gradient">EX</span>EM
          </div>
          <p className="text-sm text-white/50 max-w-sm leading-relaxed mb-2">
            Modern Websites. Real Business Growth.
          </p>
          <p className="text-sm text-white/40 max-w-sm leading-relaxed">
            Built with React and Next.js, designed to turn visitors into
            paying clients. Designed, developed, and deployed by a frontend
            specialist who cares about every pixel.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-white/40 mb-4">
            Navigate
          </div>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-white/40 mb-4">
            Get in touch
          </div>
          <a
            href="mailto:akshita666saini@gmail.com."
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-4"
          >
            <Mail size={16} /> akshita666saini@gmail.com.
          </a>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/aurexem"
              aria-label="GitHub"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/company/aurexem"
              aria-label="LinkedIn"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://www.instagram.com/aurexem"
              aria-label="Instagram"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-base-border">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Aurexem. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms</Link>
            <a href="mailto:akshita666saini@gmail.com." className="hover:text-white/70 transition-colors">akshita666saini@gmail.com.</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
