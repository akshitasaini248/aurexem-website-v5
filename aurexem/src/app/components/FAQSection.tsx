'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MessageCircle, Mail } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    q: 'What kind of websites does Aurexem build?',
    a: 'Business websites, landing pages, portfolios, and website redesigns — all built on the frontend with React and Next.js. We do not currently build backend systems, databases, or AI-powered applications.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A landing page usually takes 5–7 days. A full business website typically takes 2–4 weeks, depending on the number of pages and revisions.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We work with clients worldwide over WhatsApp, email, and video calls, and deliver in the timezone that works for you.',
  },
  {
    q: 'What information do you need to start?',
    a: 'Your business details, any existing branding (logo, colors), example sites you like, and the pages/features you need. We\'ll guide you through the rest during the discovery call.',
  },
  {
    q: 'Can I update the website myself after launch?',
    a: 'Yes, for content-managed sections. For full code-level changes, we offer ongoing maintenance plans, or you\'re welcome to hand it to your own developer since you own the code.',
  },
  {
    q: 'Where will my website be hosted?',
    a: 'We deploy on Vercel or Netlify — both are fast, reliable, and support custom domains.',
  },
  {
    q: 'Do you offer website maintenance after launch?',
    a: 'Yes. Every package includes a post-launch support window, and ongoing maintenance plans are available after that for updates, fixes, and monitoring.',
  },
  {
    q: 'What are your payment terms?',
    a: 'Typically 50% upfront to begin the project and 50% on completion before final handover. For larger projects, milestone-based payments can be arranged.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative px-6 py-28 bg-light-bg">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs uppercase tracking-wider text-accent-blue font-medium">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-light-text">
            Questions we <span className="text-gradient">get asked</span>
          </h2>
          <p className="mt-4 text-light-muted">
            Everything you need to know before working with Aurexem.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-light-border bg-light-card shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm font-medium text-light-text">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-light-muted transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-5 text-sm text-light-muted leading-relaxed"
                >
                  {faq.a}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-2xl bg-light-card border border-light-border shadow-sm p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center">
              <MessageCircle size={18} className="text-accent-blue" />
            </div>
            <div>
              <p className="font-medium text-light-text">Still have questions?</p>
              <p className="text-xs text-light-muted">We reply within 24 hours</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500/10 text-emerald-600 px-5 py-3 text-sm font-medium hover:bg-emerald-500/15 transition-colors"
            >
              <MessageCircle size={15} /> WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-blue/10 text-accent-blue px-5 py-3 text-sm font-medium hover:bg-accent-blue/15 transition-colors"
            >
              <Mail size={15} /> Send a Message
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
