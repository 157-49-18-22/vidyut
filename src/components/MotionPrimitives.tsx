import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const easeOutExpo = [0.16, 1, 0.3, 1] as const

export const Reveal: React.FC<{
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}> = ({ children, delay = 0, className = '', y = 24 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.65, delay, ease: easeOutExpo }}
    className={className}
  >
    {children}
  </motion.div>
)

export const StaggerGrid: React.FC<{
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}> = ({ children, className = '', staggerDelay = 0.08 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={{
      hidden: {},
      visible: {
        transition: { staggerChildren: staggerDelay },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
)

export const StaggerItem: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: easeOutExpo },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
)

/**
 * Censos-style numbered section eyebrow: `1-- OPERATING MANIFESTO`
 */
export const SectionEyebrow: React.FC<{
  index: string
  label: string
  dark?: boolean
  badge?: boolean
}> = ({ index, label, dark = false, badge = false }) => (
  <div
    className={`mb-5 inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] ${
      badge
        ? 'bg-[#00dffc] px-2.5 py-1 font-semibold text-[#0f172a]'
        : dark
          ? 'text-[#00dffc]'
          : 'text-[#028aa5] font-medium'
    }`}
  >
    <span>{index}--</span>
    <span className="ml-2">{label}</span>
  </div>
)

/**
 * Censos-style bracket tag: `[ BEGIN WITH THE WORK ]`
 */
export const BracketTag: React.FC<{
  children: React.ReactNode
  dark?: boolean
  className?: string
}> = ({ children, dark = false, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
      dark ? 'text-[#00dffc]' : 'text-[#028aa5]'
    } ${className}`}
  >
    <span className="opacity-60">[</span>
    <span>{children}</span>
    <span className="opacity-60">]</span>
  </span>
)

/**
 * Signature Censos Button with left cyan square arrow box
 */
export const CensosButton: React.FC<{
  to: string
  children: React.ReactNode
  variant?: 'dark' | 'light' | 'secondary'
  className?: string
}> = ({ to, children, variant = 'dark', className = '' }) => {
  if (variant === 'secondary') {
    return (
      <Link
        to={to}
        className={`inline-flex items-center justify-center border border-[#0f172a]/15 bg-[#F4F7FA] px-5 py-3 text-sm font-medium text-[#0f172a] transition hover:border-[#0f172a]/40 hover:bg-white ${className}`}
      >
        {children}
      </Link>
    )
  }

  const isLight = variant === 'light'
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3 p-1 pr-5 text-sm font-medium transition ${
        isLight
          ? 'bg-white text-[#0f172a] hover:bg-[#F4F7FA]'
          : 'bg-[#0f172a] text-white hover:bg-[#111D33]'
      } ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center bg-[#00dffc] text-[#0f172a] transition-transform group-hover:scale-95">
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
      <span>{children}</span>
    </Link>
  )
}

/**
 * 2x2 Pixel-Grid Icon motif from Censos
 */
export const PixelGridIcon: React.FC<{
  variant?: 'cyan' | 'dark' | 'white'
}> = ({ variant = 'cyan' }) => {
  const c1 =
    variant === 'cyan'
      ? 'bg-[#00dffc]'
      : variant === 'dark'
        ? 'bg-[#0f172a]'
        : 'bg-white'
  const c2 =
    variant === 'cyan'
      ? 'bg-[#028aa5]'
      : variant === 'dark'
        ? 'bg-[#0f172a]/30'
        : 'bg-white/30'
  return (
    <div className="grid h-6 w-6 grid-cols-2 gap-0.5">
      <span className={c1} />
      <span className={c2} />
      <span className={c2} />
      <span className={c1} />
    </div>
  )
}

/**
 * Jagged pixel/mosaic edge transition between light and dark sections
 */
export const PixelMosaicTransition: React.FC = () => {
  const blocks = [
    1, 0, 2, 0, 1, 2, 0, 1, 1, 0, 2, 1, 0, 2, 0, 1, 2, 1, 0, 2, 1, 0, 1, 2,
  ]
  return (
    <div className="grid grid-cols-12 sm:grid-cols-24 h-6 w-full overflow-hidden bg-white">
      {blocks.map((b, i) => (
        <div
          key={i}
          className={
            b === 1
              ? 'bg-[#0f172a]'
              : b === 2
                ? 'bg-[#00dffc]'
                : 'bg-white'
          }
        />
      ))}
    </div>
  )
}

/**
 * Flowing energy line backdrop for the Hero section
 */
export const EnergyHeroBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-light opacity-75" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 210 C 260 210, 420 120, 720 120 C 1020 120, 1180 280, 1500 280"
          stroke="rgba(15, 23, 42, 0.06)"
          strokeWidth="1.5"
        />
        <path
          d="M-60 440 C 300 440, 480 340, 760 360 C 1060 380, 1220 220, 1500 220"
          stroke="rgba(15, 23, 42, 0.05)"
          strokeWidth="1.5"
        />
        <path
          d="M-60 210 C 260 210, 420 120, 720 120 C 1020 120, 1180 280, 1500 280"
          stroke="url(#energyCyan)"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-energy-flow"
        />
        <path
          d="M-60 440 C 300 440, 480 340, 760 360 C 1060 380, 1220 220, 1500 220"
          stroke="url(#energyTeal)"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-energy-flow"
          style={{ animationDelay: '-2.5s', animationDuration: '6.5s' }}
        />
        <defs>
          <linearGradient id="energyCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00dffc" stopOpacity="0" />
            <stop offset="50%" stopColor="#00dffc" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#028aa5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="energyTeal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#028aa5" stopOpacity="0" />
            <stop offset="50%" stopColor="#00dffc" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00dffc" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
