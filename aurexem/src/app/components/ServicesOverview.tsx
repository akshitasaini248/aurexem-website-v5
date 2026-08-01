'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Building2, Radio, Rocket, Layers, User,
  RefreshCw, Wrench, Smartphone, UploadCloud, BarChart3, ArrowRight,
} from 'lucide-react';

export const services = [
  { 
    slug: 'business-website', icon: Building2, title: 'Business Website', 
    desc: 'Professional websites that establish credibility and generate leads for your business.',
    features: ['Custom design tailored to your brand', 'Mobile-responsive across all devices', 'Contact forms & lead capture', 'SEO-friendly structure', 'Fast loading speeds']
  },
  { 
    slug: 'landing-pages', icon: Radio, title: 'Landing Pages', 
    desc: 'High-converting landing pages optimized to turn visitors into paying customers.',
    features: ['Conversion-focused layout', 'A/B testing ready', 'Clear call-to-action design', 'Analytics integration', 'Quick turnaround time']
  },
  { 
    slug: 'react-development', icon: Layers, title: 'React Development', 
    desc: 'Dynamic, interactive React applications with modern component architecture.',
    features: ['Reusable component design', 'State management setup', 'Clean, maintainable code', 'Modern React best practices', 'Performance optimized']
  },
  { 
    slug: 'nextjs-development', icon: Rocket, title: 'Next.js Development', 
    desc: 'SEO-optimized, server-side rendered Next.js apps with blazing performance.',
    features: ['Server-side rendering', 'Built-in SEO optimization', 'Fast page loads', 'API routes included', 'Deployment-ready setup']
  },
  { 
    slug: 'portfolio-websites', icon: User, title: 'Portfolio Websites', 
    desc: 'Stunning portfolio sites that showcase your work and win you clients.',
    features: ['Visually striking design', 'Project showcase gallery', 'Contact/hire-me section', 'Personal branding focus', 'Easy to update content']
  },
  { 
    slug: 'website-redesign', icon: RefreshCw, title: 'Website Redesign', 
    desc: 'Transform your outdated site into a modern, conversion-focused experience.',
    features: ['Complete visual overhaul', 'Improved user experience', 'Modern design trends', 'Content migration handled', 'Performance improvements']
  },
  { 
    slug: 'maintenance', icon: Wrench, title: 'Maintenance', 
    desc: 'Ongoing support, updates, and monitoring to keep your site running smoothly.',
    features: ['Regular security updates', 'Bug fixes & troubleshooting', 'Performance monitoring', 'Content updates', 'Priority support response']
  },
  { 
    slug: 'responsive-design', icon: Smartphone, title: 'Responsive Design', 
    desc: 'Pixel-perfect layouts that look stunning on every device.',
    features: ['Mobile-first approach', 'Tablet & desktop optimization', 'Touch-friendly interfaces', 'Cross-browser testing', 'Consistent experience everywhere']
  },
  { 
    slug: 'api-integration', icon: UploadCloud, title: 'API Integration', 
    desc: 'Connect your site to payment gateways, CRMs, and third-party services.',
    features: ['Payment gateway setup', 'CRM/database connections', 'Third-party API integration', 'Secure data handling', 'Custom webhook setup']
  },
  { 
    slug: 'performance-optimization', icon: BarChart3, title: 'Performance Optimization', 
    desc: 'Speed audits and fixes to score 95+ on PageSpeed Insights.',
    features: ['Complete speed audit', 'Image & asset optimization', 'Code splitting & lazy loading', 'Caching strategy setup', 'Before/after performance report']
  },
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
