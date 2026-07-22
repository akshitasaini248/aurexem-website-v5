'use client';

import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    <section className="relative px-6 pt-40 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="relative max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-wider text-accent-blue"
        >
          Contact
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight"
        >
          Let&apos;s build your
          <br />
          <span className="text-gradient">next website.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/55 max-w-lg mx-auto leading-relaxed"
        >
          Share a few details about your project and we&apos;ll reply within 24 hours.
        </motion.p>
      </div>
    </section>
  );
}
