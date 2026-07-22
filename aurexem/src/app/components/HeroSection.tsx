'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CircleDot } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28 px-6">
      <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
    style={{
    backgroundImage: "url('/images/hero-bg.png')",
     }}
></div>

<div className="absolute inset-0 bg-black/55"></div>

<div className="absolute inset-0 bg-gradient-to-r from-[#050816]/90 via-[#0b1026]/50 to-[#050816]/90"></div>
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute top-20 -right-32 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />

      {/* Abstract workspace-style background pattern */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none overflow-hidden">
        <svg className="absolute right-0 top-0 h-full w-full" viewBox="0 0 800 600" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f7bff" />
              <stop offset="100%" stopColor="#9b5cff" />
            </linearGradient>
          </defs>
          {[...Array(6)].map((_, i) => (
            <rect
              key={i}
              x={420 + (i % 3) * 130}
              y={80 + Math.floor(i / 3) * 220}
              width="110"
              height="70"
              rx="6"
              fill="none"
              stroke="url(#screenGlow)"
              strokeWidth="1.5"
            />
          ))}
          {[...Array(40)].map((_, i) => (
            <circle
              key={`d-${i}`}
              cx={420 + (i % 10) * 38}
              cy={40 + Math.floor(i / 10) * 38}
              r="1.5"
              fill="#7ea2ff"
            />
          ))}
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 mb-8"
        >
          <CircleDot size={12} className="text-emerald-400" />
          Available for new projects
        </motion.div>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
            >
              Modern Websites.
              <br />
              <span className="text-gradient">Real Business Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed"
            >
              Aurexem builds fast, conversion-focused React &amp; Next.js
              websites for startups and businesses. From Figma design to
              production-ready code, deployed on Vercel and Netlify.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Start your project <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors"
              >
                View services
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="glass rounded-2xl p-5 font-mono text-sm text-white/70 shadow-2xl shadow-black/40">
              <div className="flex gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <p>
                <span className="text-accent-purple">const</span>{' '}
                <span className="text-white">site</span> ={' '}
                <span className="text-accent-blue">await</span>{' '}
                aurexem.build()
              </p>
              <p className="text-white/30 mt-2">// deployed in minutes</p>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-white/70">
              Lighthouse <span className="text-emerald-400 font-semibold">97</span> / 100
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
