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
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060B14] text-white">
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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-mono text-xs font-bold text-[#00D8FF] transition hover:border-[#00D8FF] hover:bg-[#00D8FF] hover:text-[#0A1322]"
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
                <li><Link to="/solutions" className="hover:text-[#00D8FF] transition">Services Overview</Link></li>
                <li><Link to="/solutions/ai" className="hover:text-[#00D8FF] transition">Artificial Intelligence</Link></li>
                <li><Link to="/solutions/cloud" className="hover:text-[#00D8FF] transition">Cloud</Link></li>
                <li><Link to="/solutions/automation" className="hover:text-[#00D8FF] transition">Automation</Link></li>
                <li><Link to="/solutions/enterprise" className="hover:text-[#00D8FF] transition">Enterprise Solutions</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Products
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/products/solar-image-vault" className="hover:text-[#00D8FF] transition">Solar Image Vault</Link></li>
                <li><Link to="/industries" className="hover:text-[#00D8FF] transition">Industries</Link></li>
                <li><Link to="/work" className="hover:text-[#00D8FF] transition">Our Work</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Company
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-[#00D8FF] transition">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-[#00D8FF] transition">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-[#00D8FF] transition">Contact Sales</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Resources
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/insights" className="hover:text-[#00D8FF] transition">Blog &amp; Insights</Link></li>
                <li><Link to="/faqs" className="hover:text-[#00D8FF] transition">FAQs</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-[#00D8FF] transition">Privacy Policy</Link></li>
                <li><Link to="/legal/terms" className="hover:text-[#00D8FF] transition">Terms of Use</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box (Shipcraft pill style) */}
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#00D8FF]">
              Newsletter
            </div>
            <p className="mt-1.5 text-lg font-semibold text-white">
              {SITE.newsletterLine}
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#00D8FF]/40 bg-[#00D8FF]/10 p-3.5 text-sm text-[#00D8FF]">
                <Check className="h-4 w-4" />
                <span>Subscribed. We will keep it useful.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex items-center rounded-xl border border-white/15 bg-[#0A1322] p-1.5 focus-within:border-[#00D8FF]"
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
                  className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#00839E] text-[#0A1322] transition hover:brightness-110"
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

        {/* SHIP-CRAFT STYLE ANIMATED REACHING HANDS STAGE + OVERSIZED WATERMARK */}
        <div className="relative mt-4 flex min-h-[260px] sm:min-h-[340px] lg:min-h-[390px] w-full flex-col items-center justify-center overflow-hidden pt-6">
          {/* Oversized Vidyutek Watermark behind the hands */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-14%] z-0 select-none text-center font-sans text-[19vw] sm:text-[17vw] lg:text-[210px] font-bold leading-none tracking-tighter text-[#00839E]/25"
          >
            Vidyutek
          </div>

          {/* Left Sculpted Human Hand reaching right */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-0 top-4 sm:top-6 z-10 w-[44%] sm:w-[40%] max-w-[540px]"
          >
            <motion.img
              src="/hand-left.png"
              alt="Human hand reaching"
              draggable={false}
              animate={{ x: [0, 8, 0], y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,216,255,0.18)]"
            />
          </motion.div>

          {/* Right Bionic Robotic Hand reaching left */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute right-0 top-8 sm:top-10 z-10 w-[44%] sm:w-[40%] max-w-[540px]"
          >
            <motion.img
              src="/hand-right.png"
              alt="Robotic hand reaching"
              draggable={false}
              animate={{ x: [0, -8, 0], y: [0, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,216,255,0.24)]"
            />
          </motion.div>

          {/* Subtle Cyan Energy Spark in the center between the fingertips */}
          <motion.div
            animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(0,216,255,0.8) 0%, rgba(0,131,158,0.1) 70%, transparent 100%)',
            }}
          />

          {/* Center Copyright & Tagline (just like Shipcraft) */}
          <div className="relative z-20 px-4 text-center">
            <div className="font-mono text-xs text-white/55">
              © {new Date().getFullYear()} {SITE.name}
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-white/75">
              {SITE.tagline}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
