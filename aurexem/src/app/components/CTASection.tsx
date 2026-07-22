'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Eye, CircleDot } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Projects' },
  { value: '5★', label: 'Avg Rating Goal' },
  { value: '24hr', label: 'Response' },
];

export default function CTASection() {
  return (
    <section className="relative px-6 py-28 bg-base-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 mb-8">
            <CircleDot size={12} className="text-emerald-400" />
            Currently accepting projects
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-5">
            Ready to launch your <span className="text-gradient">next project?</span>
          </h2>
          <p className="text-white/55 max-w-lg mx-auto mb-9">
            Let&apos;s turn your idea into a fast, modern website that wins clients.
            The consultation is free — the results are real.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Start Your Project <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors"
            >
              <Eye size={16} /> View Services
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto border-t border-white/10 pt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-semibold">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-white/40">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
