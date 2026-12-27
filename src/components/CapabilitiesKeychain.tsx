import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { CAPABILITIES } from '../data/content'
import { BracketTag, CensosButton, Reveal, SectionEyebrow } from './MotionPrimitives'

const CHARM_IMAGES: Record<string, string> = {
  ai: '/charm-ai.png',
  cloud: '/charm-cloud.png',
  automation: '/charm-auto.png',
}

export const CapabilitiesKeychain: React.FC = () => {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })
  const activeCap =
    CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0]
  const activeIdx = CAPABILITIES.findIndex((c) => c.id === activeId)

  return (
    <div
      ref={containerRef}
      className="relative grid w-full items-center gap-8 px-6 pb-20 sm:px-12 lg:grid-cols-12 lg:gap-10"
    >
      {/* LEFT: UNBOXED 3D TRANSPARENT KEYCHAIN HOOKED TO CENTRAL SILVER RING */}
      <div className="relative flex min-h-[460px] sm:min-h-[540px] flex-col items-center justify-start lg:col-span-6 lg:self-start">
        <motion.div
          initial={{ y: -320, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: -320, opacity: 0 }}
          transition={{
            type: 'spring',
            stiffness: 110,
            damping: 13,
            mass: 1.15,
          }}
          className="relative z-10 flex w-full flex-col items-center"
        >
          {/* Central Silver Split-Keyring */}
          <svg
            viewBox="0 0 180 90"
            className="pointer-events-none relative z-30 h-20 w-40 -mt-3 drop-shadow-[0_10px_14px_rgba(15, 23, 42,0.28)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="splitRingCenter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="38%" stopColor="#E2E8F0" />
                <stop offset="72%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <ellipse
              cx="90"
              cy="22"
              rx="64"
              ry="56"
              fill="none"
              stroke="url(#splitRingCenter)"
              strokeWidth="11"
            />
            <ellipse
              cx="90"
              cy="22"
              rx="59"
              ry="51"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              opacity="0.8"
            />
          </svg>

          {/* All 3 transparent 3D chains & charms hooked directly onto the keyring */}
          <div className="relative -mt-6 h-[360px] sm:h-[420px] w-full max-w-[540px]">
            {CAPABILITIES.map((cap, idx) => {
              const isSelected = cap.id === activeId
              const isHovered = cap.id === hoveredId
              const isTop = isHovered || (!hoveredId && isSelected)
              const baseAngle = idx === 0 ? 22 : idx === 1 ? 0 : -22
              const swayAmp = idx === 0 ? 2.1 : idx === 1 ? -1.8 : 2.1
              const attachOffset =
                idx === 0 ? '-26px' : idx === 2 ? '26px' : '0px'

              return (
                <motion.div
                  key={cap.id}
                  animate={{
                    rotate: [
                      baseAngle - swayAmp,
                      baseAngle + swayAmp,
                      baseAngle - swayAmp,
                    ],
                  }}
                  transition={{
                    rotate: {
                      duration: 3.8 + idx * 0.45,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }}
                  style={{
                    transformOrigin: 'top center',
                    left: `calc(50% + ${attachOffset})`,
                  }}
                  className={`pointer-events-none absolute top-0 -translate-x-1/2 flex flex-col items-center transition-transform duration-300 ${
                    isHovered ? 'z-50' : isSelected ? 'z-40' : 'z-20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => {
                      setHoveredId(cap.id)
                      setActiveId(cap.id)
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-pressed={isSelected}
                    aria-label={`Select ${cap.title}`}
                    className="pointer-events-auto group cursor-pointer focus:outline-none"
                  >
                    <img
                      src={CHARM_IMAGES[cap.id]}
                      alt={`${cap.title} 3D Keychain Charm`}
                      draggable={false}
                      className={`h-72 w-auto sm:h-88 object-contain transition-all duration-300 ${
                        isTop
                          ? 'scale-110 drop-shadow-[0_22px_34px_rgba(0, 223, 252,0.45)]'
                          : 'opacity-90 hover:opacity-100 drop-shadow-[0_14px_20px_rgba(15, 23, 42,0.22)]'
                      }`}
                    />
                  </button>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Crisp Selector Pills directly under the charms */}
        <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-2">
          {CAPABILITIES.map((cap, idx) => {
            const isSelected = cap.id === activeId
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveId(cap.id)}
                onMouseEnter={() => {
                  setHoveredId(cap.id)
                  setActiveId(cap.id)
                }}
                onMouseLeave={() => setHoveredId(null)}
                className={`border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition ${
                  isSelected
                    ? 'border-[#0f172a] bg-[#00dffc] text-[#0f172a] shadow-sm'
                    : 'border-[#0f172a]/15 bg-white text-[#0f172a]/70 hover:border-[#0f172a]'
                }`}
              >
                [ 0{idx + 1} ] {cap.title}
              </button>
            )
          })}
        </div>
      </div>

      {/* RIGHT: HEADING + SELECTED CAPABILITY INFO CARD SIDE-BY-SIDE */}
      <div className="space-y-8 pt-6 lg:col-span-6 lg:pt-14">
        <Reveal>
          <SectionEyebrow index="4" label="CAPABILITIES" />
          <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
            Purpose-built capabilities for every business function.
          </h2>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCap.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border border-[#0f172a]/15 bg-white shadow-xl shadow-[#0f172a]/5"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#0f172a]/12 p-7 sm:flex-row sm:items-center">
              <div>
                <BracketTag>0{activeIdx + 1}</BracketTag>
                <h3 className="mt-2 text-3xl font-bold text-[#0f172a]">
                  {activeCap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0f172a]/75 sm:text-base">
                  {activeCap.line}
                </p>
              </div>
              <CensosButton to={activeCap.href} variant="dark">
                Learn More
              </CensosButton>
            </div>

            <div className="bg-[#0f172a] p-7 text-white bg-tech-grid-dark">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#00dffc]">
                INCLUDED CAPABILITIES
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {activeCap.bullets.map((b, bIdx) => (
                  <div
                    key={b}
                    className="flex items-center justify-between border border-white/15 bg-[#0b1120]/90 px-4 py-3.5"
                  >
                    <span className="text-sm font-medium">{b}</span>
                    <span className="font-mono text-[11px] text-[#00dffc]">
                      0{bIdx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden border-t border-[#0f172a]/12 bg-[#F4F7FA] py-2.5">
              <div className="animate-marquee font-mono text-[11px] uppercase tracking-widest text-[#0f172a]/65">
                {[...activeCap.bullets, ...activeCap.bullets, ...activeCap.bullets].map(
                  (b, i) => (
                    <span key={i} className="mx-6">
                      -- {b} --
                    </span>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
