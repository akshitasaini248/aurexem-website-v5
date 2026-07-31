'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Building2, Radio, Rocket, Layers, User,
  RefreshCw, Wrench, Smartphone, UploadCloud, BarChart3, ArrowRight,
} from 'lucide-react';

 export const services = [
  { slug: 'business-website', icon: Building2, title: 'Business Website', desc: 'Professional websites that establish credibility and generate leads for your business.' },
  { slug: 'landing-pages', icon: Radio, title: 'Landing Pages', desc: 'High-converting landing pages optimized to turn visitors into paying customers.' },
  { slug: 'react-development', icon: Layers, title: 'React Development', desc: 'Dynamic, interactive React applications with modern component architecture.' },
  { slug: 'nextjs-development', icon: Rocket, title: 'Next.js Development', desc: 'SEO-optimized, server-side rendered Next.js apps with blazing performance.' },
  { slug: 'portfolio-websites', icon: User, title: 'Portfolio Websites', desc: 'Stunning portfolio sites that showcase your work and win you clients.' },
  { slug: 'website-redesign', icon: RefreshCw, title: 'Website Redesign', desc: 'Transform your outdated site into a modern, conversion-focused experience.' },
  { slug: 'maintenance', icon: Wrench, title: 'Maintenance', desc: 'Ongoing support, updates, and monitoring to keep your site running smoothly.' },
  { slug: 'responsive-design', icon: Smartphone, title: 'Responsive Design', desc: 'Pixel-perfect layouts that look stunning on every device.' },
  { slug: 'api-integration', icon: UploadCloud, title: 'API Integration', desc: 'Connect your site to payment gateways, CRMs, and third-party services.' },
  { slug: 'performance-optimization', icon: BarChart3, title: 'Performance Optimization', desc: 'Speed audits and fixes to score 95+ on PageSpeed Insights.' },
];

export default function ServicesOverview() {
  return (
    <section className="relative px-6 py-28 bg-light-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">
              What we build
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text max-w-lg">
              Services that <span className="text-gradient">move the needle</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-light-card border border-light-border px-5 py-2.5 text-sm font-medium text-light-text hover:shadow-md transition-shadow shrink-0"
          >
            All Services <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
          <Link href={`/services/${s.slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl bg-light-card border border-light-border p-7 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-accent-blue/30 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-5 group-hover:bg-accent-blue/15 transition-colors">
                <s.icon size={20} className="text-accent-blue" />
              </div>
              <h3 className="text-base font-medium text-light-text mb-2">{s.title}</h3>
              <p className="text-sm text-light-muted leading-relaxed">{s.desc}</p>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
