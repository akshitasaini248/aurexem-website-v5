'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Github, Linkedin, Instagram, Send } from 'lucide-react';

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Connect this to Formspree, Resend, or your preferred form handler.
    setSubmitted(true);
  };

  return (
    <section className="relative px-6 pb-28">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-base-border bg-base-card p-8"
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center mb-4">
                <Send size={18} />
              </div>
              <h3 className="font-medium mb-2">Message sent</h3>
              <p className="text-sm text-white/55">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-white/50 mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  required
                  type="text"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-accent-blue outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-accent-blue outline-none transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-2" htmlFor="project">
                  Tell us about your project
                </label>
                <textarea
                  id="project"
                  required
                  rows={4}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-accent-blue outline-none transition-colors resize-none"
                  placeholder="What are you looking to build?"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Send message <Send size={15} />
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          <a
            href="mailto:akshita666saini@gmail.com."
            className="flex items-center gap-4 rounded-2xl border border-base-border bg-base-card p-6 hover:border-white/20 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm text-white/50">akshita666saini@gmail.com.</p>
            </div>
          </a>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-base-border bg-base-card p-6 hover:border-white/20 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center shrink-0">
              <MessageCircle size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">WhatsApp</p>
              <p className="text-sm text-white/50">Chat with us directly</p>
            </div>
          </a>

          <div className="rounded-2xl border border-base-border bg-base-card p-6">
            <p className="text-sm font-medium mb-4">Follow along</p>
            <div className="flex gap-3">
              <a href="https://github.com/aurexem" aria-label="GitHub" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors">
                <Github size={16} />
              </a>
              <a href="https://www.linkedin.com/company/aurexem" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="https://www.instagram.com/aurexem" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
