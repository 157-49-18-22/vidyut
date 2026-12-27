import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Lock,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import {
  FAQS,
  INDUSTRIES,
  // INSIGHTS_ARTICLES,
  SITE,
  VIDYUTEK_FRAMEWORK,
  WHY_VIDYUTEK,
} from '../data/content'
import {
  BracketTag,
  CensosButton,
  PixelGridIcon,
  PixelMosaicTransition,
  Reveal,
  SectionEyebrow,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives'
// import { FinalCta } from '../components/FinalCta'
// import { FunctionMatrix } from '../components/FunctionMatrix'
// import { CapabilitiesKeychain } from '../components/CapabilitiesKeychain'
import { ManifestoStickyCards } from '../components/ManifestoStickyCards'
import { TransformationStaircase } from '../components/TransformationStaircase'
import { AgentsTimeline } from '../components/AgentsTimeline'
import LightTunnel from '../components/LightTunnel'
import Threads from '../components/Threads'

const MARQUEE_PILLARS = [
  'ARTIFICIAL INTELLIGENCE',
  'CLOUD ARCHITECTURE',
  'INDUSTRIAL AUTOMATION',
  'ENTERPRISE SYSTEMS',
  'SOLAR IMAGE VAULT',
  'PREDICTIVE ANALYTICS',
]

const ISO_NODES = [
  { x: 300, y: 72, activeLayer: 0 },
  { x: 240, y: 106.6, activeLayer: 1 },
  { x: 360, y: 106.6, activeLayer: 1 },
  { x: 180, y: 141.2, activeLayer: 2 },
  { x: 300, y: 141.2, activeLayer: 2 },
  { x: 420, y: 141.2, activeLayer: 2 },
]

const SECURITY_ITEMS = [
  { icon: Lock, label: 'Role-based access' },
  { icon: ShieldCheck, label: 'Encryption' },
  { icon: Workflow, label: 'Audit trails' },
  { icon: Bot, label: 'Human oversight' },
]

export const HomePage: React.FC = () => {
  // const [activeInsight, setActiveInsight] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const featuredIndustries = INDUSTRIES.filter((industry) => industry.featuredOnHome)
  // const selectedInsight = INSIGHTS_ARTICLES[activeInsight] ?? INSIGHTS_ARTICLES[0]

  return (
    <div className="bg-white">
      {/* 1-- HERO */}
      <section className="relative overflow-hidden border-b border-[#0f172a]/12 bg-[#0b1120]">
        <div className="relative flex min-h-[600px] sm:min-h-[680px] w-full items-center">
          {/* Full-Bleed Interactive LightTunnel Background */}
          <div className="absolute inset-0">
            <LightTunnel
              cableColor="#7CEBFF"
              pulseColor="#00dffc"
              tunnelColor="#028aa5"
              tunnelOpacity={0.22}
              cableCount={68}
              pulseDensity={0.75}
              flowDirection="inward"
              mouseInteraction
              clickSurge
              speed={0.08}
              pulseSpeed={0.9}
              pulseLength={0.34}
              pulseBlend={0.65}
              pulseWidth={1.2}
              thickness={0.4}
              rimWidth={0.28}
              waviness={0.22}
              sway={0.35}
              bend={0.38}
              glow={1.55}
              size={1.08}
              centerX={0.22}
              centerY={0}
              fadeNear={0.42}
              fadeFar={2.1}
              brightness={1.25}
              colorVariance
              grain
              grainIntensity={0.03}
              mouseStrength={0.14}
              intro
              lightMode={false}
            />
          </div>

          {/* Volumetric Tunnel Core Breathing Glow (gives 3D physical depth) */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [0.92, 1.12, 0.92],
              opacity: [0.35, 0.62, 0.35],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-[61%] top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(0, 223, 252,0.42) 0%, rgba(2, 138, 165,0.18) 45%, transparent 75%)',
            }}
          />

          {/* Floating Ambient Light Motes for Atmospheric Realism */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[
              { left: '48%', top: '28%', size: 3, dur: 5.5, delay: 0 },
              { left: '66%', top: '22%', size: 2.5, dur: 6.2, delay: 0.8 },
              { left: '74%', top: '64%', size: 3.5, dur: 4.8, delay: 1.4 },
              { left: '54%', top: '72%', size: 2, dur: 5.9, delay: 0.4 },
              { left: '82%', top: '42%', size: 3, dur: 6.8, delay: 1.9 },
              { left: '38%', top: '58%', size: 2.5, dur: 5.2, delay: 1.1 },
            ].map((mote, idx) => (
              <motion.span
                key={idx}
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: mote.size,
                  height: mote.size,
                }}
                animate={{
                  y: [0, -24, 0],
                  x: [0, idx % 2 === 0 ? 12 : -12, 0],
                  opacity: [0.15, 0.85, 0.15],
                  scale: [0.8, 1.35, 0.8],
                }}
                transition={{
                  duration: mote.dur,
                  delay: mote.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#7CEBFF] shadow-[0_0_12px_rgba(0, 223, 252,0.9)]"
              />
            ))}
          </div>

          {/* Subtle Left Readability Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1120]/88 via-[#0b1120]/45 to-transparent" />

          {/* Hero Copy & CTAs */}
          <div className="pointer-events-none relative z-10 w-full px-6 pt-28 pb-20 sm:px-12 lg:px-16">
            <div className="max-w-xl space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link
                  to={SITE.announcement.href}
                  className="pointer-events-auto group inline-flex items-center gap-1.5 text-xs font-medium text-[#00dffc] transition hover:text-white"
                >
                  <span>
                    {SITE.announcement.badge}: {SITE.announcement.text}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]"
              >
                Engineering Intelligent Enterprises
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="text-sm leading-relaxed text-white/75 sm:text-base"
              >
                AI, cloud and automation built into the way your business works, for faster
                decisions, smoother workflows and continuous improvement.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <Link
                  to="/contact"
                  className="pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-[#00dffc] bg-[#00dffc] px-5 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-white hover:border-white"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/solutions"
                  className="pointer-events-auto inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/15"
                >
                  Explore More
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* <FunctionMatrix /> */}

      {/* Clients & Partners */}
      <section className="border-b border-[#0f172a]/12 bg-[#F4F7FA]">
        <div className="w-full pt-16 pb-12">
          <div className="px-6 text-center sm:px-12">
            <Reveal>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#028aa5]">
                -- OUR CLIENTS & PARTNERS --
              </div>
              <h2 className="mx-auto mt-4 max-w-3xl text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                We help businesses become intelligent enterprises through connected systems and
                tailored solutions.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 overflow-hidden border-y border-[#0f172a]/12 bg-white">
            <div className="animate-marquee">
              {[...MARQUEE_PILLARS, ...MARQUEE_PILLARS].map((pillar, index) => (
                <div
                  key={`${pillar}-${index}`}
                  className="flex h-20 min-w-[240px] items-center justify-center border-r border-[#0f172a]/12 px-8 font-mono text-xs font-medium uppercase tracking-widest text-[#0f172a]/60 transition hover:bg-[#F4F7FA] hover:text-[#0f172a]"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ManifestoStickyCards />

      {/* 2-- VIDYUTEK FRAMEWORK */}
      <section className="border-b border-[#0f172a]/12 bg-[#F4F7FA]">
        <div className="w-full px-6 py-24 sm:px-12 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:pb-16">
              <SectionEyebrow index="2" label="VIDYUTEK FRAMEWORK" badge />
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
                Three layers behind every intelligent enterprise.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/70 sm:text-base">
                Connected systems that enhance operations, decisions, and teams without adding
                tool sprawl.
              </p>
              <div className="mt-8">
                <CensosButton to="/contact" variant="dark">
                  Book a Demo
                </CensosButton>
              </div>
              <p className="mt-10 hidden text-sm leading-relaxed text-[#0f172a]/65 lg:block">
                Vidyutek delivers systems that enhance operations, decisions, and empower teams.
              </p>
            </div>
            <div className="space-y-8 lg:col-span-7 lg:space-y-24 lg:pb-12">
              {VIDYUTEK_FRAMEWORK.map((layer, index) => {
                const Icon = index === 0 ? Workflow : index === 1 ? Bot : ShieldCheck
                return (
                  <div
                    key={layer.num}
                    style={{ zIndex: index + 1 }}
                    className="lg:sticky lg:top-24 border border-[#0f172a]/15 bg-white shadow-[0_12px_36px_rgba(15, 23, 42,0.06)]"
                  >
                    <div className="p-8 sm:p-10">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center bg-[#00dffc] text-[#0f172a]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <BracketTag>{layer.num}</BracketTag>
                      </div>
                      <h3 className="mt-6 text-2xl font-bold text-[#0f172a]">{layer.title}</h3>
                      <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[#0f172a]/70">
                        {layer.desc}
                      </p>
                    </div>
                    <div className="relative h-56 overflow-hidden border-t border-[#0f172a]/10 bg-[#F4F7FA]">
                      <svg
                        viewBox="0 0 600 220"
                        className="h-full w-full"
                        preserveAspectRatio="xMidYMid slice"
                        aria-hidden="true"
                      >
                        <defs>
                          <pattern
                            id={`iso-grid-${index}`}
                            width="60"
                            height="34.6"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M30 0 L60 17.3 L30 34.6 L0 17.3 Z"
                              fill="none"
                              stroke="#0f172a"
                              strokeOpacity="0.08"
                              strokeWidth="1"
                            />
                          </pattern>
                        </defs>
                        <rect width="600" height="220" fill={`url(#iso-grid-${index})`} />
                        {ISO_NODES.map((node) => {
                          const active = node.activeLayer === index
                          return (
                            <g key={`${node.x}-${node.y}`}>
                              <polygon
                                points={`${node.x},${node.y - 22} ${node.x + 38},${node.y} ${node.x},${node.y + 22} ${node.x - 38},${node.y}`}
                                fill={active ? '#00dffc' : '#FFFFFF'}
                                fillOpacity={active ? 0.22 : 0.85}
                                stroke={active ? '#028aa5' : '#0f172a'}
                                strokeOpacity={active ? 0.55 : 0.14}
                                strokeWidth="1.2"
                              />
                              <polygon
                                points={`${node.x - 38},${node.y} ${node.x},${node.y + 22} ${node.x},${node.y + 44} ${node.x - 38},${node.y + 22}`}
                                fill={active ? '#00dffc' : '#E6ECF2'}
                                fillOpacity={active ? 0.16 : 0.7}
                                stroke={active ? '#028aa5' : '#0f172a'}
                                strokeOpacity={active ? 0.45 : 0.12}
                                strokeWidth="1.2"
                              />
                              <polygon
                                points={`${node.x},${node.y + 22} ${node.x + 38},${node.y} ${node.x + 38},${node.y + 22} ${node.x},${node.y + 44}`}
                                fill={active ? '#028aa5' : '#D9E2EC'}
                                fillOpacity={active ? 0.2 : 0.65}
                                stroke={active ? '#028aa5' : '#0f172a'}
                                strokeOpacity={active ? 0.45 : 0.12}
                                strokeWidth="1.2"
                              />
                              {active && (
                                <circle cx={node.x} cy={node.y} r="4" fill="#00dffc" />
                              )}
                            </g>
                          )
                        })}
                      </svg>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3-- WHY VIDYUTEK */}
      <section className="border-b border-[#0f172a]/12 bg-white">
        <div className="w-full">
          <div className="relative overflow-hidden bg-[#0f172a] px-6 py-16 text-white sm:px-12">
            <div className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionEyebrow index="3" label="WHY VIDYUTEK" badge />
                <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  An enterprise approach to transformation.
                </h2>
              </div>
              <CensosButton to="/contact" variant="light">
                Book a Demo
              </CensosButton>
            </div>
          </div>
          <div className="grid divide-y divide-[#0f172a]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
            {WHY_VIDYUTEK.map((item, index) => (
              <div key={item.title} className="flex flex-col justify-between p-8 sm:p-10">
                <div>
                  <h3 className="text-2xl font-bold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0f172a]/70">{item.desc}</p>
                </div>
                <div className="mt-12 flex items-center justify-between pt-4 border-t border-[#0f172a]/10">
                  <PixelGridIcon variant="cyan" />
                  <BracketTag>0{index + 1}</BracketTag>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-- CAPABILITIES */}
      {/*
      <section className="relative overflow-hidden border-b border-[#0f172a]/12 bg-gradient-to-b from-[#E8F0F7] via-[#F4F8FB] to-[#FFFFFF]">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-60" />
        <div className="relative w-full">
          <CapabilitiesKeychain />
        </div>
      </section>
      */}

      <PixelMosaicTransition />
      <TransformationStaircase />

      {/* 6-- VIDYUTEK AGENTS (Vertical Timeline) */}
      <AgentsTimeline />

      {/* 7-- INDUSTRY SOLUTIONS */}
      <section className="relative overflow-hidden border-b border-[#0f172a]/12 bg-white">
        <div className="pointer-events-none absolute inset-0 opacity-45">
          <Threads
            color="#028aa5"
            accentColor="#00dffc"
            lineCount={90}
            thickness={0.6}
            softness={1.3}
            amplitude={1.7}
            distance={0.4}
            waves={1.05}
            speed={0.6}
            split={0.04}
            fray={0.5}
            angle={25}
            taper={0.85}
            brightness={1.4}
            parting={0}
            enableMouseInteraction
            fade={0}
            opacity={1}
            seed={0}
          />
        </div>
        <div className="relative z-10 w-full px-6 py-24 sm:px-12 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <SectionEyebrow index="7" label="INDUSTRY SOLUTIONS" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
                Tailored to your industry.
              </h2>
            </Reveal>
            <CensosButton to="/industries" variant="secondary">
              View All Industries
            </CensosButton>
          </div>
          <StaggerGrid className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredIndustries.map((industry, index) => (
              <StaggerItem key={industry.slug}>
                <Link
                  to={`/industries/${industry.slug}`}
                  className="group flex h-full min-h-[200px] flex-col justify-between border border-[#0f172a]/12 bg-[#F4F7FA]/85 p-7 backdrop-blur-sm transition hover:border-[#0f172a] hover:bg-white"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center bg-[#0f172a] font-mono text-xs font-bold text-[#00dffc]">
                        0{index + 1}
                      </span>
                      <BracketTag>
                        0{index + 1} / {industry.name}
                      </BracketTag>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center border border-[#0f172a]/15 bg-white text-[#0f172a] transition group-hover:bg-[#00dffc]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-2xl font-bold text-[#0f172a]">{industry.name}</h3>
                    <p className="mt-1.5 text-sm text-[#0f172a]/70">{industry.homeLine}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 10-- SECURITY AND GOVERNANCE */}
      <section className="border-b border-[#0f172a]/12 bg-[#F4F7FA]">
        <div className="w-full px-6 py-20 sm:px-12 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionEyebrow index="10" label="SECURITY AND GOVERNANCE" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                Intelligence you can trust.
              </h2>
              <p className="mt-4 text-base text-[#0f172a]/70">
                Role-based access, encryption, audit trails and human oversight.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border border-[#0f172a]/12 bg-[#0f172a]/12 lg:col-span-6">
              {SECURITY_ITEMS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-white p-6">
                  <Icon className="h-5 w-5 shrink-0 text-[#028aa5]" />
                  <span className="text-sm font-semibold text-[#0f172a]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11-- NEWS AND INSIGHTS */}
      {/*
      <section className="border-b border-[#0f172a]/12 bg-white">
        <div className="w-full px-6 py-24 sm:px-12 lg:px-16">
          <Reveal>
            <SectionEyebrow index="11" label="NEWS AND INSIGHTS" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
              Field notes for systems that have to work.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="divide-y divide-[#0f172a]/12 border-y border-[#0f172a]/12 lg:col-span-7">
              {INSIGHTS_ARTICLES.map((article, index) => {
                const isActive = activeInsight === index
                return (
                  <div
                    key={article.slug}
                    onMouseEnter={() => setActiveInsight(index)}
                    className={`p-6 transition ${isActive ? 'bg-[#F4F7FA]' : 'bg-white'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <BracketTag>{article.category}</BracketTag>
                      <span className="font-mono text-xs text-[#028aa5]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0f172a]">{article.title}</h3>
                    {isActive && (
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <p className="text-sm text-[#0f172a]/70 line-clamp-2">{article.summary}</p>
                        <Link
                          to={`/insights/${article.slug}`}
                          className="inline-flex shrink-0 items-center gap-2 bg-[#0f172a] p-1 pr-3 text-xs font-medium text-white"
                        >
                          <span className="flex h-6 w-6 items-center justify-center bg-[#00dffc] text-[#0f172a]">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                          <span>Read More</span>
                        </Link>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-[#0f172a]/15 bg-[#0f172a] p-8 text-white bg-tech-grid-dark">
                <div>
                  <BracketTag dark>{selectedInsight.category}</BracketTag>
                  <h3 className="mt-5 text-2xl font-bold text-white">{selectedInsight.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {selectedInsight.summary}
                  </p>
                </div>
                <div className="mt-8">
                  <CensosButton to={`/insights/${selectedInsight.slug}`} variant="light">
                    Read Field Note
                  </CensosButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* 12-- COMMON QUESTIONS */}
      <section className="bg-[#F4F7FA]">
        <div className="w-full px-6 py-24 sm:px-12 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <SectionEyebrow index="12" label="COMMON QUESTIONS" />
                <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
                  Everything worth knowing.
                </h2>
                <div className="mt-8">
                  <CensosButton to="/contact" variant="dark">
                    Get in Touch
                  </CensosButton>
                </div>
              </div>
            </div>
            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.q} className="border border-[#0f172a]/12 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between px-6 py-5 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <BracketTag>0{index + 1}</BracketTag>
                        <span className="text-base font-semibold text-[#0f172a]">{faq.q}</span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#028aa5] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#0f172a]/10 px-6 py-4 text-sm leading-relaxed text-[#0f172a]/75">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* <FinalCta /> */}
    </div>
  )
}
