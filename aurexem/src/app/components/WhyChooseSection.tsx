'use client';

import { motion } from 'framer-motion';
import { Gauge, MessageSquare, Code2, Clock, IndianRupee } from 'lucide-react';

const points = [
  {
    icon: Gauge,
    title: 'Performance-First Builds',
    desc: 'Sites built with Core Web Vitals in mind. Expect 90+ Lighthouse scores, fast load times, and SEO-ready architecture.',
    dark: true,
  },
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    desc: 'Work directly with the developer. No account managers, no delays. WhatsApp, email, or a call.',
    dark: false,
  },
  {
    icon: Code2,
    title: 'Clean, Scalable Code',
    desc: 'TypeScript, component-driven architecture, and documented code. Easy to maintain and extend as your business grows.',
    dark: false,
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Structured milestones with clear timelines. You see real progress every few days — no radio silence.',
    dark: false,
  },
  {
    icon: IndianRupee,
    title: 'Transparent Pricing',
    desc: 'Fixed-price packages with no hidden fees. You know exactly what you pay before we write a single line of code.',
    dark: true,
    span: true,
  },
];

export default function WhyChooseSection() {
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
            Why Aurexem
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            Built different. <span className="text-gradient">By design.</span>
          </h2>
          <p className="mt-4 text-light-muted max-w-lg">
            We don&apos;t just write code. We build digital experiences that
            drive real business results — without the agency overhead.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-[28px] p-8 transition-all hover:-translate-y-1 ${
                point.span ? 'md:col-span-2' : ''
              } ${
                point.dark
                  ? 'bg-base-black text-white border border-white/10 hover:border-white/20'
                  : 'bg-light-card text-light-text border border-light-border shadow-sm hover:shadow-md'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                  point.dark ? 'bg-gradient-brand' : 'bg-accent-blue/10'
                }`}
              >
                <point.icon size={20} className={point.dark ? 'text-white' : 'text-accent-blue'} />
              </div>
              <h3 className="text-lg font-medium mb-2">{point.title}</h3>
              <p className={`text-sm leading-relaxed ${point.dark ? 'text-white/55' : 'text-light-muted'}`}>
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
