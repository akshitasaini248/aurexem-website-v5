'use client';

import { motion } from 'framer-motion';

const categories = [
  {
    label: 'Frontend',
    items: [
      { name: 'React.js', color: '#61dafb' },
      { name: 'Next.js', color: '#3b82f6' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Tailwind CSS', color: '#38bdf8' },
    ],
  },
  {
    label: 'Tools & Deploy',
    items: [
      { name: 'Git & GitHub', color: '#f97316' },
      { name: 'Vercel', color: '#10b981' },
      { name: 'Netlify', color: '#22d3ee' },
      { name: 'Figma', color: '#f97316' },
      { name: 'VS Code', color: '#3b82f6' },
    ],
  },
  {
    label: 'Skills',
    items: [
      { name: 'REST API', color: '#6366f1' },
      { name: 'Responsive Design', color: '#f43f5e' },
      { name: 'SEO Optimization', color: '#eab308' },
      { name: 'Performance Audit', color: '#22c55e' },
      { name: 'Figma to Code', color: '#a855f7' },
    ],
  },
];

export default function TechStack() {
  return (
    <section className="relative px-6 py-28 bg-light-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">
            Technology Stack
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            Built with the <span className="text-gradient">best tools</span>
          </h2>
          <p className="mt-4 text-light-muted">
            Every technology we use is chosen for performance, maintainability, and developer experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {categories.map((cat, ci) => (
            <div key={cat.label}>
              <h3 className="text-xs uppercase tracking-wider text-light-muted font-medium mb-4">
                {cat.label}
              </h3>
              <div className="space-y-3">
                {cat.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: ci * 0.1 + i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl bg-light-card border border-light-border px-5 py-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-medium text-light-text">{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
