'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'FitZone',
    desc: 'A conversion-focused gym landing page with membership plans, class schedules, and trainer profiles. Built fully responsive with clean component architecture.',
    tech: ['React', 'Tailwind CSS', 'Responsive Design'],
    live: 'https://fitnessgymlandingpage-akshita.netlify.app',
    badge: '97 Lighthouse',
  },
  {
    title: 'TaskFlow',
    desc: 'A SaaS landing page for a productivity product, structured around clear feature storytelling and a strong conversion path.',
    tech: ['React', 'Tailwind CSS'],
    live: 'https://saaslandingpage-akshita.netlify.app',
    badge: 'Fast & SEO-ready',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="relative px-6 py-28 bg-light-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-xl"
        >
          <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">
            Featured work
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            Projects that <span className="text-gradient">prove the point</span>
          </h2>
          <p className="mt-4 text-light-muted max-w-lg">
            Real websites, built to perform — not just to look good.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl bg-light-card border border-light-border shadow-sm hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="relative">
                <div className="rounded-t-2xl overflow-hidden bg-base-black">
                  <div className="flex gap-1.5 px-4 py-3 bg-base-gray">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="aspect-video bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center">
                    <span className="text-2xl font-semibold text-white/40">{p.title}</span>
                  </div>
                </div>
                <div className="absolute -bottom-4 right-6 rounded-full bg-light-card shadow-lg border border-light-border px-4 py-2 text-xs font-semibold text-accent-blue">
                  {p.badge}
                </div>
              </div>

              <div className="p-7 pt-8">
                <h3 className="font-medium text-lg text-light-text mb-2">{p.title}</h3>
                <p className="text-sm text-light-muted mb-5 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-accent-blue/8 text-accent-blue font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-5 pt-5 border-t border-light-border">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:underline"
                  >
                    Live Preview <ExternalLink size={13} />
                  </a>
                  <a
                    href="https://github.com/aurexem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-light-muted hover:text-light-text"
                  >
                    <Github size={13} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
