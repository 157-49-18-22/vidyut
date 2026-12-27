import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { OPERATING_MANIFESTO } from '../data/content'
import {
  BracketTag,
  PixelGridIcon,
  Reveal,
  SectionEyebrow,
} from './MotionPrimitives'
import { ManifestoIcon3D } from './AnimatedCardIcons'

/**
 * 1-- Operating Manifesto section with Censos-style sticky sequential step-up:
 * - Screen pins on desktop while scrolling through the track.
 * - Card /02 rises from stepped-down position until level with Card /01.
 * - Once Card /02 is aligned with Card /01, Card /03 rises until all 3 cards align.
 */
export const ManifestoStickyCards: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeManifestoCard, setActiveManifestoCard] = useState<string | null>(
    null
  )
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  })

  // Phase 1 (0.05 -> 0.48): Card 02 rises from +88px to 0px (level with Card 01)
  const card2Y = useTransform(smoothProgress, [0.05, 0.48], [88, 0])
  // Phase 2 (0.48 -> 0.90): Card 03 rises from +176px to 0px (after Card 02 aligns)
  const card3Y = useTransform(smoothProgress, [0.48, 0.9], [176, 0])

  return (
    <section
      ref={trackRef}
      className="relative border-b border-[#0f172a]/12 bg-white md:h-[250vh]"
    >
      <div className="w-full px-6 py-16 sm:px-12 lg:px-16 md:sticky md:top-20 md:py-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow index="1" label="OPERATING MANIFESTO" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
                Technology should live inside your operations.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Reveal delay={0.1}>
              <p className="text-sm leading-relaxed text-[#0f172a]/65">
                Not beside the business as another tool, but within the
                decisions, handoffs, and controls that make the work move.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:items-start md:pb-24">
          {OPERATING_MANIFESTO.map((item, idx) => {
            const isOn = activeManifestoCard === item.num
            const yMotion =
              !isDesktop ? 0 : idx === 1 ? card2Y : idx === 2 ? card3Y : 0

            return (
              <motion.article
                key={item.num}
                style={{ y: yMotion }}
                tabIndex={0}
                onClick={() => setActiveManifestoCard(isOn ? null : item.num)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveManifestoCard(isOn ? null : item.num)
                  }
                }}
                className={`nw-card group relative min-h-[470px] sm:min-h-[500px] cursor-pointer select-none will-change-transform ${
                  isOn ? 'is-on' : ''
                }`}
              >
                {/* Shared Live Lottie Animation with Subtle Cyan Stage Glow */}
                <div className="pointer-events-none relative z-20 flex flex-col items-center pt-14 pb-4">
                  <div
                    aria-hidden="true"
                    className="absolute top-12 h-36 w-36 rounded-full bg-[#00dffc]/15 blur-2xl"
                  />
                  <div className="relative z-10">
                    <ManifestoIcon3D index={idx} />
                  </div>
                </div>

                {/* Base Face (Deep Navy with subtle Cyan border, smooth radial glow & notched badge) */}
                <div className="nw-card-face nw-card-base absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#00dffc]/35 bg-[#0f172a] p-8 text-white shadow-[0_18px_48px_rgba(15,23,42,0.16)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 25%, rgba(0, 223, 252, 0.10), transparent 60%), radial-gradient(circle at 85% 90%, rgba(2, 138, 165, 0.16), transparent 55%)',
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between">
                    <span className="-ml-8 -mt-8 flex h-13 w-22 items-center justify-center rounded-br-[20px] border-b border-r border-[#00dffc]/35 bg-[#0b1120]/70 font-mono text-sm font-semibold text-[#00dffc]">
                      /{item.num}
                    </span>
                    <PixelGridIcon variant="cyan" />
                  </div>

                  <div className="relative z-10 mt-auto pb-5 text-center">
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/65">
                      {item.desc}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-center gap-2.5 border-t border-white/10 pt-4 text-sm font-medium text-[#00dffc]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00dffc] text-[#0f172a]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <BracketTag dark>{item.tag}</BracketTag>
                  </div>
                </div>

                {/* Fill Face (Electric Cyan fill crossfade on hover/tap) */}
                <div
                  aria-hidden="true"
                  className="nw-card-face nw-card-fill absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#0f172a]/25 bg-[#00dffc] p-8 text-[#0f172a] opacity-0 shadow-2xl shadow-[#00dffc]/25"
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="-ml-8 -mt-8 flex h-13 w-22 items-center justify-center rounded-br-[20px] border-b border-r border-[#0f172a]/35 font-mono text-sm font-semibold text-[#0f172a]">
                      /{item.num}
                    </span>
                    <PixelGridIcon variant="dark" />
                  </div>

                  <div className="relative z-10 mt-auto pb-5 text-center">
                    <h3 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#0f172a]/85">
                      {item.desc}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-center gap-2.5 border-t border-[#0f172a]/15 pt-4 text-sm font-semibold text-[#0f172a]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0f172a] text-[#00dffc]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                      [ {item.tag} ]
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
