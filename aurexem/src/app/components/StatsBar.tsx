'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '15+', label: 'Projects Shipped' },
  { value: '97', label: 'Avg. Lighthouse Score' },
  { value: '24h', label: 'Response Time' },
  { value: '100%', label: 'Frontend Focused' },
];

export default function StatsBar() {
  return (
    <section className="relative px-6 -mt-14 z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl glass px-4 py-6 text-center"
          >
            <div className="text-2xl sm:text-3xl font-semibold text-gradient">{s.value}</div>
            <div className="mt-1 text-xs text-white/50">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
