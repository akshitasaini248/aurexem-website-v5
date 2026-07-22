'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const credentials = [
  'Frontend Development Intern experience through an NSDC-certified virtual internship program',
  'Skyscanner Front-End Software Engineering simulation, completed on Forage',
  '15+ live projects deployed and shipped on Netlify and Vercel',
  'Hands-on with Figma-to-code workflows, REST API integration, and responsive design',
];

export default function TestimonialsSection() {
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
            Why trust Aurexem
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            Early-stage, but <span className="text-gradient">not inexperienced.</span>
          </h2>
          <p className="mt-4 text-light-muted">
            Aurexem is a new agency, and we&apos;d rather be upfront about that
            than show you invented reviews. Here&apos;s what backs the work instead.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {credentials.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-3 rounded-2xl bg-light-card border border-light-border shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <CheckCircle2 size={20} className="text-accent-blue shrink-0 mt-0.5" />
              <span className="text-sm text-light-muted leading-relaxed">{c}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
