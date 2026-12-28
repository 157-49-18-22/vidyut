import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { SITE } from '../data/content'
import { VidyutekLogo } from './Logo'

const INTEREST_OPTIONS = [
  'ARTIFICIAL INTELLIGENCE',
  'CLOUD',
  'AUTOMATION',
  'ENTERPRISE SOLUTIONS',
  'SOLAR IMAGE VAULT',
  'OTHER',
]

const SCOPE_OPTIONS = [
  'DISCOVERY',
  'PILOT / POC',
  'FULL DEPLOYMENT',
  'MANAGED CLOUD',
  'NOT SURE YET',
]

export const Footer: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'ARTIFICIAL INTELLIGENCE',
  ])
  const [selectedScope, setSelectedScope] = useState<string>('PILOT / POC')
  const [submitted, setSubmitted] = useState(false)

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b1120] text-white">
      {/* Full-Bleed 3D Atmospheric Background Image */}
      <img
        src="/footer-3d-bloom.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1120]/75 via-[#0f172a]/55 to-[#0b1120]/90"
      />

      <div className="relative z-10 w-full px-5 pt-16 pb-12 sm:px-12 sm:pt-20 sm:pb-14 lg:px-16">
        {/* Top Split: "Let's connect" + Frosted Glass Inquiry Card */}
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Prompt */}
          <div className="space-y-5 sm:space-y-6 lg:col-span-5">
            <Link to="/" className="inline-block">
              <VidyutekLogo className="h-8 w-8" showWordmark dark />
            </Link>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Let&apos;s connect
            </h2>

            <p className="max-w-md text-xs font-medium uppercase leading-relaxed tracking-[0.12em] text-white/80 sm:text-sm">
              From one workflow to the whole enterprise, let&apos;s turn
              opportunities into measurable outcomes.
            </p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0f172a] shadow-lg transition hover:bg-[#00dffc]"
              >
                <span>Send a Mail</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Frosted Glass Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-[#0f172a]/55 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9">
              {submitted ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center space-y-4 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00dffc] text-[#0f172a]">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Thank you, {name}.
                  </h3>
                  <p className="max-w-md text-sm text-white/75">
                    We&apos;ve received your inquiry for{' '}
                    <span className="text-[#00dffc]">
                      {selectedInterests.join(', ') || 'Enterprise Solutions'}
                    </span>{' '}
                    ({selectedScope}). Our team will reach out to {email}{' '}
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setEmail('')
                    }}
                    className="mt-2 rounded-full border border-white/25 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#00dffc] hover:text-[#00dffc]"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Info */}
                  <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
                      Contact Info*
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="YOUR NAME*"
                        className="w-full rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-xs font-medium tracking-wider text-white placeholder:text-white/50 focus:border-[#00dffc] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="YOUR E-MAIL*"
                        className="w-full rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-xs font-medium tracking-wider text-white placeholder:text-white/50 focus:border-[#00dffc] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Interested In */}
                  <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
                      You Are Interested In*
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {INTEREST_OPTIONS.map((option) => {
                        const active = selectedInterests.includes(option)
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleInterest(option)}
                            className={`rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-wider transition ${active
                              ? 'border-[#00dffc] bg-[#00dffc]/20 text-[#00dffc]'
                              : 'border-white/20 bg-white/[0.03] text-white/80 hover:border-white/45 hover:text-white'
                              }`}
                          >
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Scope / Stage */}
                  <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
                      Project Scope*
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {SCOPE_OPTIONS.map((scope) => {
                        const active = selectedScope === scope
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-wider transition ${active
                              ? 'border-[#00dffc] bg-[#00dffc]/20 text-[#00dffc]'
                              : 'border-white/20 bg-white/[0.03] text-white/80 hover:border-white/45 hover:text-white'
                              }`}
                          >
                            {scope}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Submit Pill Button */}
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-white via-[#e2f8fc] to-white py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0f172a] shadow-lg transition hover:from-[#00dffc] hover:via-[#7CEBFF] hover:to-[#00dffc]"
                  >
                    Start a Journey
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Divider & Footer Directory */}
        <div className="mt-16 border-t border-white/15 pt-12">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Keep in Touch */}
            <div className="space-y-4 lg:col-span-5">
              <div className="text-xl font-semibold text-white">
                Keep in touch
              </div>
              <a
                href="mailto:contact@vidyutek.in"
                className="block text-sm text-white/75 transition hover:text-[#00dffc]"
              >
                contact@vidyutek.in
              </a>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85">
                <span className="h-2 w-2 rounded-full bg-[#00dffc]" />
                <span>{SITE.tagline}</span>
              </div>
              <p className="max-w-sm pt-1 text-xs leading-relaxed text-white/55">
                {SITE.positioning}
              </p>
            </div>

            {/* Right Clean Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Solutions
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/80">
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
                <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                  <li><Link to="/products/solar-image-vault" className="hover:text-[#00dffc] transition">Solar Image Vault</Link></li>
                  <li><Link to="/industries" className="hover:text-[#00dffc] transition">Industries</Link></li>
                  <li><Link to="/work" className="hover:text-[#00dffc] transition">Our Work</Link></li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Company
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                  <li><Link to="/about" className="hover:text-[#00dffc] transition">About Us</Link></li>
                  <li><Link to="/careers" className="hover:text-[#00dffc] transition">Careers</Link></li>
                  <li><Link to="/contact" className="hover:text-[#00dffc] transition">Contact Sales</Link></li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Resources
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                  <li><Link to="/insights" className="hover:text-[#00dffc] transition">Blog &amp; Insights</Link></li>
                  <li><Link to="/faqs" className="hover:text-[#00dffc] transition">FAQs</Link></li>
                  <li><Link to="/legal/privacy" className="hover:text-[#00dffc] transition">Privacy Policy</Link></li>
                  <li><Link to="/legal/terms" className="hover:text-[#00dffc] transition">Terms of Use</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-xs text-white/45">
            © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
