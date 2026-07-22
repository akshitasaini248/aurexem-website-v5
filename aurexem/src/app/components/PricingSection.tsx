'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '₹15,000',
    desc: 'Perfect for small businesses and individuals who need a professional online presence.',
    features: ['5-page responsive website', 'Mobile-first design', 'Basic SEO setup', 'Contact form integration', 'Vercel/Netlify deployment', '15 days post-launch support'],
  },
  {
    name: 'Growth',
    price: '₹35,000',
    desc: 'For growing businesses that need a feature-rich website with custom functionality.',
    features: ['Up to 15 pages', 'React/Next.js development', 'Advanced SEO + sitemap', 'REST API integration (1 service)', 'Performance optimization', 'CMS integration (optional)', '14-day delivery', '30 days post-launch support'],
    highlight: true,
  },
  {
    name: 'Premium',
    price: '₹65,000',
    desc: 'For established businesses needing a premium, custom-built web application.',
    features: ['Unlimited pages', 'Full Next.js frontend app', 'Multiple REST API integrations', 'Advanced animations (Framer Motion)', 'Figma to code conversion', 'Performance audit & optimization', '60 days post-launch support'],
  },
];

export default function PricingSection() {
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
            Transparent Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            No surprises. <span className="text-gradient">Just results.</span>
          </h2>
          <p className="mt-4 text-light-muted">
            Fixed-price packages. Pay only for what you need.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col transition-all hover:-translate-y-1 ${
                plan.highlight
                  ? 'bg-base-black text-white border border-white/10 shadow-xl md:scale-105'
                  : 'bg-light-card border border-light-border shadow-sm hover:shadow-md text-light-text'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-4 py-1 text-xs font-semibold">
                  Most Popular
                </span>
              )}
              <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">{plan.name}</span>
              <p className="text-3xl font-semibold my-3">{plan.price}</p>
              <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? 'text-white/55' : 'text-light-muted'}`}>{plan.desc}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`flex gap-2.5 text-sm ${plan.highlight ? 'text-white/70' : 'text-light-muted'}`}>
                    <Check size={16} className="text-accent-blue shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`text-center rounded-full px-5 py-3 text-sm font-medium transition-opacity ${
                  plan.highlight
                    ? 'bg-gradient-brand hover:opacity-90'
                    : 'border border-light-border hover:border-accent-blue/40'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-light-muted mt-12">
          All prices include GST. Custom requirements?{' '}
          <Link href="/contact" className="text-accent-blue hover:underline">Let&apos;s talk.</Link>
        </p>
      </div>
    </section>
  );
}
