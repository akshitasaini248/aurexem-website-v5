'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ServicesCTA() {
  return (
    <section className="relative px-6 py-24">
      <div className="max-w-4xl mx-auto text-center rounded-3xl border border-base-border bg-base-card p-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Not sure which service fits?
          </h2>
          <p className="text-white/55 max-w-lg mx-auto mb-9">
            Tell us what you&apos;re trying to build — we&apos;ll recommend the right scope for your budget and timeline.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Talk to us <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
