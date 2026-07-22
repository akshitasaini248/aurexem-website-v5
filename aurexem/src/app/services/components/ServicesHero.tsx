'use client';

import { motion } from 'framer-motion';

export default function ServicesHero() {
  return (
    <section className="relative px-6 pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-wider text-accent-blue"
        >
          Services
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight"
        >
          Frontend expertise,
          <br />
          <span className="text-gradient">applied end to end.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/55 max-w-xl mx-auto leading-relaxed"
        >
          From a single landing page to a full business website — every
          service below is something we build ourselves, with React,
          Next.js, and Tailwind CSS.
        </motion.p>
      </div>
    </section>
  );
}
