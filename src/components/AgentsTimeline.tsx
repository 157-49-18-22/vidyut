import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

type AgentMilestone = {
  label: string
  shortLabel: string
  dotClass: string
  timing: string
  headline: string
  context: string
  outcome: string
}

const AGENT_MILESTONES: AgentMilestone[] = [
  {
    label: '01 · RESEARCH AGENT',
    shortLabel: '01 · RESEARCH',
    dotClass: 'bg-dot-ops',
    timing: '~12s',
    headline: '“Gathers and summarises information.”',
    context:
      'Reads technical specs, vendor sheets, and regulatory updates across SharePoint and Vendor PDFs.',
    outcome: 'Structured executive brief with cited internal sources',
  },
  {
    label: '02 · OPERATIONS AGENT',
    shortLabel: '02 · OPERATIONS',
    dotClass: 'bg-dot-prod',
    timing: '~4s',
    headline: '“Monitors bottlenecks and routes plant approvals.”',
    context:
      'Tracks shift logs, SAP S/4HANA purchase orders, and MES telemetry with zero missed SLAs.',
    outcome: 'Automated approval routing with audit trail',
  },
  {
    label: '03 · CUSTOMER AGENT',
    shortLabel: '03 · CUSTOMER',
    dotClass: 'bg-dot-sales',
    timing: '~6s',
    headline: '“Resolves inquiries with live order context.”',
    context: 'Pulls Zendesk tickets, carrier tracking, and WMS serial history directly into replies.',
    outcome: 'First-touch response and instant RMA dispatch',
  },
  {
    label: '04 · KNOWLEDGE AGENT',
    shortLabel: '04 · KNOWLEDGE',
    dotClass: 'bg-dot-finance',
    timing: '~3s',
    headline: '“Turns scattered SOPs into grounded answers.”',
    context:
      'Indexes revision-locked engineering manuals from Confluence and QMS Vault for floor teams.',
    outcome: 'Step-by-step floor guidance linked to SOP revision',
  },
  {
    label: '05 · DECISION AGENT',
    shortLabel: '05 · DECISION',
    dotClass: 'bg-dot-support',
    timing: '~9s',
    headline: '“Scores trade-offs and flags variance early.”',
    context:
      'Evaluates supplier quotes, margin targets, and NetSuite GL variance before month-end close.',
    outcome: 'Ranked recommendation memo with audit rationale',
  },
]

export const AgentsTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0)
  const milestoneRefs = useRef<Array<HTMLElement | null>>([])
  const ticking = useRef(false)

  const setActive = useCallback((idx: number) => {
    setActiveStep((current) => (current === idx ? current : idx))
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      window.requestAnimationFrame(() => {
        const viewportMid = window.innerHeight * 0.4
        let closestIdx = 0
        let closestDist = Infinity

        milestoneRefs.current.forEach((el, i) => {
          if (!el) return
          const dist = Math.abs(el.getBoundingClientRect().top - viewportMid)
          if (dist < closestDist) {
            closestDist = dist
            closestIdx = i
          }
        })

        setActive(closestIdx)
        ticking.current = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [setActive])

  const jumpTo = (idx: number) => {
    setActive(idx)
    milestoneRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const fillPct = 12 + (activeStep / (AGENT_MILESTONES.length - 1)) * 88

  return (
    <section className="w-full bg-surface text-on-surface" aria-label="Vidyutek Agents">
      <div className="w-full max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-section items-start">
          {/* Left sticky editorial anchor */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-ink-muted uppercase">
                VIDYUTEK AGENTS · 05
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Agents for a more capable{' '}
                <em className="font-serif text-serif-accent-mobile md:text-serif-accent italic font-normal">
                  workforce
                </em>
                .
              </h1>
              <p className="font-body text-body-lg text-ink-muted text-pretty">
                Scroll to see how each specialist turns raw context into verified work.
              </p>
            </div>

            {/* Minimalist vertical index */}
            <div className="flex flex-col gap-gutter-sm" aria-label="Agent timeline index">
              {AGENT_MILESTONES.map((agent, idx) => (
                <button
                  key={agent.shortLabel}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`v-nav-btn flex items-center gap-gutter-sm text-left font-mono text-mono-sm transition-colors duration-state-change ${
                    idx === activeStep ? 'text-on-surface' : 'text-ink-muted hover:text-on-surface'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${agent.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{agent.shortLabel}</span>
                </button>
              ))}
            </div>

            <div>
              <Link
                to="/solutions/ai"
                className="group inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore AI Agents</span>
                <span
                  className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </Link>
            </div>
          </div>

          {/* Right boxless vertical timeline */}
          <div className="lg:col-span-8 relative">
            {/* Thin continuous vertical spine */}
            <div className="absolute left-2 top-3 bottom-6 w-px bg-outline" aria-hidden="true">
              <div
                className="w-0.5 -ml-px bg-primary transition-all duration-surface-enter"
                style={{ height: `${fillPct}%` }}
              />
            </div>

            <div className="flex flex-col">
              {AGENT_MILESTONES.map((agent, idx) => {
                const isSelected = idx === activeStep
                const isPassed = idx <= activeStep
                return (
                  <article
                    key={agent.label}
                    ref={(el) => {
                      milestoneRefs.current[idx] = el
                    }}
                    onClick={() => jumpTo(idx)}
                    className={`v-milestone relative pl-10 pb-gutter-xl mb-gutter-xl border-b border-outline cursor-pointer group ${
                      idx === AGENT_MILESTONES.length - 1 ? 'pb-gutter-md mb-0 border-b-0' : ''
                    }`}
                  >
                    <div className="absolute left-0.5 top-1.5 w-3.5 h-3.5 flex items-center justify-center z-10">
                      {isSelected ? (
                        <span
                          className="v-pulse absolute inset-0 rounded-full border border-primary animate-sleek-ring pointer-events-none"
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="v-pulse hidden" aria-hidden="true" />
                      )}
                      <span
                        className={`v-dot relative w-3 h-3 rounded-full transition-transform duration-surface-enter ${
                          isSelected
                            ? `${agent.dotClass} scale-125`
                            : isPassed
                              ? 'bg-primary'
                              : 'bg-surface border border-outline-strong'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-md">
                        <span
                          className={`font-mono text-mono-sm uppercase transition-colors duration-state-change ${
                            isSelected
                              ? 'text-on-surface'
                              : 'text-ink-muted group-hover:text-on-surface'
                          }`}
                        >
                          {agent.label}
                        </span>
                        <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
                          {agent.timing}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                        {agent.headline}
                      </h2>
                      <p className="font-body text-body-md text-ink-muted text-pretty max-w-2xl">
                        {agent.context}
                      </p>
                      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                        <span
                          className="material-symbols-outlined text-body-md text-success"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {agent.outcome}
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal bottom ledger */}
      <footer className="w-full border-t border-outline bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-ink-muted uppercase">
              ENTERPRISE GUARDRAILS
            </span>
            <span className="font-body text-body-sm text-on-surface">SOC2 Type II</span>
            <span className="text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="font-body text-body-sm text-on-surface">Zero Data Retention</span>
            <span className="text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="font-body text-body-sm text-on-surface">Role-Based Access</span>
          </div>
          <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
            VIDYUTEK WORKFORCE OS
          </span>
        </div>
      </footer>
    </section>
  )
}
