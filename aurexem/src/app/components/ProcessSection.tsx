'use client';

import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code2, FlaskConical, Rocket } from 'lucide-react';

const steps = [
  { num: 1, icon: MessageSquare, label: 'Discovery', day: 'Day 1', title: 'Free Consultation', desc: 'We discuss your goals, target audience, and technical requirements in a 30-minute call.' },
  { num: 2, icon: PenTool, label: 'Design', day: 'Days 2-4', title: 'Wireframe & Prototype', desc: 'We create Figma wireframes and get your approval before writing a single line of code.' },
  { num: 3, icon: Code2, label: 'Development', day: 'Days 5-18', title: 'Build & Iterate', desc: 'We build in sprints, sharing progress every 2-3 days for your feedback and adjustments.' },
  { num: 4, icon: FlaskConical, label: 'Testing', day: 'Days 19-21', title: 'QA & Optimization', desc: 'Cross-browser testing, mobile QA, performance optimization, and SEO audit.' },
  { num: 5, icon: Rocket, label: 'Launch', day: 'Day 22', title: 'Deploy & Handover', desc: 'We deploy to Vercel/Netlify, configure your domain, and hand over full ownership.' },
];

export default function ProcessSection() {
  return (
    <section className="relative px-6 py-28 bg-base-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">
            How we work
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
            From idea to live site <span className="text-gradient">in 22 days</span>
          </h2>
          <p className="mt-4 text-white/55">
            A clear, repeatable process that keeps you informed at every step and eliminates surprises.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative text-center"
            >
              <div className="absolute -top-2 right-6 sm:right-1/4 w-6 h-6 rounded-full bg-gradient-brand text-xs font-semibold flex items-center justify-center">
                {step.num}
              </div>
              <div className="w-20 h-20 mx-auto rounded-full border border-accent-blue/30 bg-accent-blue/5 flex items-center justify-center mb-4 shadow-[0_0_30px_-5px_rgba(79,123,255,0.4)]">
                <step.icon size={26} className="text-accent-blue" />
              </div>
              <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">{step.label}</span>
              <p className="text-xs text-white/40 mb-2">{step.day}</p>
              <h3 className="font-medium mb-2">{step.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
