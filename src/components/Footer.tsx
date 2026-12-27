import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { SITE } from '../data/content'
import { VidyutekLogo } from './Logo'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b1120] text-white">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-35" />

      <div className="relative w-full">
        {/* Top Row: Brand, Navigation Links & Newsletter (Shipcraft Layout) */}
        <div className="grid gap-10 px-6 pt-16 pb-10 sm:px-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-3">
            <Link to="/">
              <VidyutekLogo className="h-8 w-8" showWordmark dark />
            </Link>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              {SITE.positioning}
            </p>
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-mono text-xs font-bold text-[#00dffc] transition hover:border-[#00dffc] hover:bg-[#00dffc] hover:text-[#0f172a]"
              >
                in
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Solutions
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/solutions" className="hover:text-[#00dffc] transition">Services Overview</Link></li>
                <li><Link to="/solutions/ai" className="hover:text-[#00dffc] transition">Artificial Intelligence</Link></li>
                <li><Link to="/solutions/cloud" className="hover:text-[#00dffc] transition">Cloud</Link></li>
                <li><Link to="/solutions/automation" className="hover:text-[#00dffc] transition">Automation</Link></li>
                <li><Link to="/solutions/enterprise" className="hover:text-[#00dffc] transition">Enterprise Solutions</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Products
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/products/solar-image-vault" className="hover:text-[#00dffc] transition">Solar Image Vault</Link></li>
                <li><Link to="/industries" className="hover:text-[#00dffc] transition">Industries</Link></li>
                <li><Link to="/work" className="hover:text-[#00dffc] transition">Our Work</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Company
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-[#00dffc] transition">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-[#00dffc] transition">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-[#00dffc] transition">Contact Sales</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Resources
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/insights" className="hover:text-[#00dffc] transition">Blog &amp; Insights</Link></li>
                <li><Link to="/faqs" className="hover:text-[#00dffc] transition">FAQs</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-[#00dffc] transition">Privacy Policy</Link></li>
                <li><Link to="/legal/terms" className="hover:text-[#00dffc] transition">Terms of Use</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box (Shipcraft pill style) */}
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#00dffc]">
              Newsletter
            </div>
            <p className="mt-1.5 text-lg font-semibold text-white">
              {SITE.newsletterLine}
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#00dffc]/40 bg-[#00dffc]/10 p-3.5 text-sm text-[#00dffc]">
                <Check className="h-4 w-4" />
                <span>Subscribed. We will keep it useful.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex items-center rounded-xl border border-white/15 bg-[#0f172a] p-1.5 focus-within:border-[#00dffc]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00dffc] to-[#028aa5] text-[#0f172a] transition hover:brightness-110"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-2.5 text-xs text-white/40">
              Practical field notes. No spam.
            </p>
          </div>
        </div>

        {/* ENTERPRISE NEURAL CIRCUIT & TELEMETRY STAGE + OVERSIZED WATERMARK */}
        <div className="relative mt-4 flex min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] w-full flex-col items-center justify-center overflow-hidden pt-4">
          {/* Oversized Vidyutek Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-14%] z-0 select-none text-center font-sans text-[19vw] sm:text-[17vw] lg:text-[210px] font-bold leading-none tracking-tighter text-[#028aa5]/22"
          >
            Vidyutek
          </div>

          {/* Animated Enterprise Data-Bus SVG Constellation */}
          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <defs>
              <linearGradient id="footer-bus-left" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00dffc" stopOpacity="0" />
                <stop offset="65%" stopColor="#00dffc" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#7CEBFF" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="footer-bus-right" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#00dffc" stopOpacity="0" />
                <stop offset="65%" stopColor="#00dffc" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#7CEBFF" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Left Incoming Enterprise Traces */}
            {[
              'M 0 70 H 320 L 410 140 H 540',
              'M 0 160 H 530',
              'M 0 250 H 320 L 410 180 H 540',
            ].map((d, idx) => (
              <g key={`left-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="url(#footer-bus-left)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#7CEBFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="24 220"
                  animate={{ strokeDashoffset: [244, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.5,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: idx * 0.6,
                  }}
                />
              </g>
            ))}

            {/* Right Outgoing Execution Traces */}
            {[
              'M 1200 70 H 880 L 790 140 H 660',
              'M 1200 160 H 670',
              'M 1200 250 H 880 L 790 180 H 660',
            ].map((d, idx) => (
              <g key={`right-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="url(#footer-bus-right)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#00dffc"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="24 220"
                  animate={{ strokeDashoffset: [244, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.5,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: idx * 0.6 + 0.3,
                  }}
                />
              </g>
            ))}

            {/* Center Rotating Orbit Rings */}
            <motion.circle
              cx="600"
              cy="160"
              r="76"
              fill="none"
              stroke="#00dffc"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="6 8"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '600px 160px' }}
            />
            <motion.circle
              cx="600"
              cy="160"
              r="102"
              fill="none"
              stroke="#028aa5"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="12 14"
              animate={{ rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '600px 160px' }}
            />
          </svg>

          {/* Subtle Cyan Core Glow */}
          <motion.div
            animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(0, 223, 252,0.45) 0%, rgba(2, 138, 165,0.12) 65%, transparent 100%)',
            }}
          />

          {/* Center Core Emblem, Copyright & Tagline */}
          <div className="relative z-20 flex flex-col items-center px-4 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00dffc]/35 bg-[#0f172a]/90 shadow-[0_0_24px_rgba(0, 223, 252,0.22)]">
              <VidyutekLogo className="h-6 w-6" showWordmark={false} dark />
            </div>
            <div className="font-mono text-xs text-white/60">
              © {new Date().getFullYear()} {SITE.name}
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-white/85">
              {SITE.tagline}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
