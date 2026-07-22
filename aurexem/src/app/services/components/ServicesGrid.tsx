'use client';

import { motion } from 'framer-motion';
import { services } from '../../components/ServicesOverview';

export default function ServicesGrid() {
  return (
    <section className="relative px-6 py-20 bg-light-bg">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group rounded-2xl bg-light-card border border-light-border shadow-sm p-7 hover:shadow-xl hover:-translate-y-1.5 hover:border-accent-blue/30 transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-5 group-hover:bg-accent-blue/15 transition-colors">
              <s.icon size={20} className="text-accent-blue" />
            </div>
            <h3 className="font-medium text-light-text mb-2">{s.title}</h3>
            <p className="text-sm text-light-muted leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
