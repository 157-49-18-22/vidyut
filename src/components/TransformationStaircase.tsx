import React, { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'
import { Box, Eye, Layers, Network } from 'lucide-react'
import { TRANSFORMATION_PROCESS } from '../data/content'
import { CensosButton, Reveal, SectionEyebrow } from './MotionPrimitives'
import Ferrofluid from './Ferrofluid'

const STEP_ICONS = [Eye, Network, Box, Layers] as const

const STEP_COLS = [
  'md:col-start-2 md:col-span-4',
  'md:col-start-4 md:col-span-4',
  'md:col-start-6 md:col-span-4',
  'md:col-start-8 md:col-span-4',
] as const

const StaircaseRow: React.FC<{
  step: string
  title: string
  desc: string
  index: number
}> = ({ step, title, desc, index }) => {
  const rowRef = useRef<HTMLDivElement>(null)
  const isFilled = useInView(rowRef, {
    margin: '0px 0px -38% 0px',
    once: false,
  })
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 82%', 'center 48%'],
  })
  const fillScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  })

  const Icon = STEP_ICONS[index] ?? Eye
  const colClass = STEP_COLS[index] ?? STEP_COLS[0]

  return (
    <div ref={rowRef} className="border-b border-white/12">
      <div className="grid grid-cols-1 px-4 md:grid-cols-12 md:px-0">
        <div
          className={`relative min-h-[210px] sm:min-h-[270px] overflow-hidden border-x border-white/12 bg-[#0b1120]/75 backdrop-blur-[2px] ${colClass}`}
        >
          {/* Scroll-driven Electric Cyan Fill Layer */}
          <motion.div
            style={{ scaleY: fillScaleY, transformOrigin: 'bottom' }}
            className="pointer-events-none absolute inset-0 bg-[#00dffc]"
            aria-hidden="true"
          />

          {/* Card Content */}
          <div className="relative z-10 flex h-full min-h-[210px] sm:min-h-[270px] flex-col justify-between p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isFilled ? 'text-[#0f172a]/75' : 'text-[#00dffc]'
                  }`}
                >
                  [ {step} ]
                </span>
                <h3
                  className={`mt-2 text-2xl sm:text-3xl font-bold tracking-tight transition-colors duration-300 ${
                    isFilled ? 'text-[#0f172a]' : 'text-white'
                  }`}
                >
                  {title}
                </h3>
              </div>

              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center transition-colors duration-300 ${
                  isFilled
                    ? 'bg-[#0f172a] text-[#00dffc]'
                    : 'bg-[#00dffc] text-[#0f172a]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </div>

            <p
              className={`mt-10 max-w-sm text-sm leading-relaxed transition-colors duration-300 ${
                isFilled ? 'text-[#0f172a]/90 font-medium' : 'text-white/70'
              }`}
            >
              {desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export const TransformationStaircase: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0b1120] pt-24 pb-8 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <Ferrofluid
          colors={['#ffffff', '#E0FBFF', '#00dffc']}
          spikeHeight={1}
          sharpness={2.5}
          tilt={48}
          mouseInteraction
          clickPulse
          brightness={1}
          scale={1.6}
          turbulence={1}
          fluidity={0.5}
          speed={0.5}
          magnetism={1}
          variation={0}
          flowDirection="down"
          mouseStrength={1}
          mouseRadius={0.22}
          intro
          lightMode={false}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1120]/65 via-transparent to-[#0b1120]/75" />

      <div className="relative w-full px-5 pb-12 sm:px-12 sm:pb-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionEyebrow index="5" label="TRANSFORMATION PROCESS" badge />
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              From business strategy to intelligent execution.
            </h2>
          </Reveal>
          <div className="flex flex-col items-start gap-5 lg:max-w-sm">
            <p className="text-sm leading-relaxed text-white/70">
              Our transformation framework helps organisations adopt AI, cloud,
              and automation with clarity and confidence.
            </p>
            <CensosButton to="/contact" variant="light">
              Book a Demo
            </CensosButton>
          </div>
        </div>
      </div>

      {/* 4-Step Diagonal Staircase Grid */}
      <div className="relative w-full border-t border-white/12">
        {TRANSFORMATION_PROCESS.map((item, idx) => (
          <StaircaseRow
            key={item.step}
            step={item.step}
            title={item.title}
            desc={item.desc}
            index={idx}
          />
        ))}
      </div>
    </section>
  )
}
