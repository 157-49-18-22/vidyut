import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Step = {
  num: string
  title: string
  summary: string
  icon: string
  system: string
  rule: string
  output: string
}

type FunctionItem = {
  key: string
  label: string
  title: string
  problem: string
  dotClass: string
  tintBg: string
  tintText: string
  desc: string
  sla: string
  slaNote: string
  coverage: string
  coverageNote: string
  steps: Step[]
}

const FUNCTIONS: FunctionItem[] = [
  {
    key: 'operations',
    label: 'Operations',
    title: 'Vidyutek for Operations',
    problem: 'APPROVAL DELAYS',
    dotClass: 'bg-dot-ops',
    tintBg: 'bg-tint-ops',
    tintText: 'text-on-tint-ops',
    desc: 'Route, track and escalate approvals automatically across plants and regional teams.',
    sla: '14 min',
    slaNote: 'Down from 3.2 days',
    coverage: '100%',
    coverageNote: 'Policy-verified logs',
    steps: [
      {
        num: '01',
        title: 'Request Triggered',
        summary: 'Captures capex, PO, or shift-change requests from ERP or chat.',
        icon: 'bolt',
        system: 'SAP S/4HANA Â· Slack Â· Teams',
        rule: 'Listens for new procurement or shift-override events and normalizes cost-center metadata.',
        output: 'Validated Event ID',
      },
      {
        num: '02',
        title: 'Policy Check',
        summary: 'Evaluates spend limits, plant rules, and delegation matrices.',
        icon: 'verified_user',
        system: 'Vidyutek Policy Engine',
        rule: 'Cross-checks budget thresholds and active approver availability in under 200ms.',
        output: 'Compliance Score: Pass',
      },
      {
        num: '03',
        title: 'Auto-Route & Escalate',
        summary: 'Routes to the right owner and escalates before SLA breach.',
        icon: 'alt_route',
        system: 'Teams Â· Email Â· Mobile Push',
        rule: 'Sends one-tap approval cards and auto-escalates to backup lead after 30 minutes.',
        output: 'Signed Approval Token',
      },
      {
        num: '04',
        title: 'Audit Logged',
        summary: 'Writes immutable approval trail back to your ERP ledger.',
        icon: 'fact_check',
        system: 'SAP Ledger Â· Snowflake',
        rule: 'Records actor, timestamp, policy version, and decision hash for ISO/SOX audits.',
        output: 'Immutable Audit Packet',
      },
    ],
  },
  {
    key: 'production',
    label: 'Production & Quality',
    title: 'Vidyutek for Production & Quality',
    problem: 'TRACEABILITY GAPS',
    dotClass: 'bg-dot-prod',
    tintBg: 'bg-tint-prod',
    tintText: 'text-on-tint-prod',
    desc: 'Connect shop-floor telemetry, batch inspections, and CAPA workflows in real time.',
    sla: '4.5 min',
    slaNote: 'Batch release cycle',
    coverage: '99.9%',
    coverageNote: 'Lot-level genealogy',
    steps: [
      {
        num: '01',
        title: 'Sensor & Lot Capture',
        summary: 'Ingests PLC/MES readings and operator QC checks per batch.',
        icon: 'precision_manufacturing',
        system: 'Siemens MES Â· OPC-UA',
        rule: 'Streams line telemetry and links raw material lot IDs to active work orders.',
        output: 'Batch Genealogy Graph',
      },
      {
        num: '02',
        title: 'Deviation Detected',
        summary: 'Flags out-of-spec tolerances before defective units ship.',
        icon: 'troubleshoot',
        system: 'Vidyutek Vision & QA',
        rule: 'Applies SPC control limits to catch thermal or torque drift immediately.',
        output: 'Hold Ticket #QA-409',
      },
      {
        num: '03',
        title: 'CAPA Dispatched',
        summary: 'Assigns root-cause tasks to line supervisors and QA leads.',
        icon: 'assignment_late',
        system: 'QMS Â· Plant Tablets',
        rule: 'Opens corrective action workflow with attached sensor snapshots and SOPs.',
        output: 'Verified Containment',
      },
      {
        num: '04',
        title: 'Certificate Issued',
        summary: 'Publishes signed CoA and updates ERP inventory status.',
        icon: 'workspace_premium',
        system: 'Oracle SCM Â· Customer Portal',
        rule: 'Releases approved batch to finished goods and archives e-signature records.',
        output: 'Signed Digital CoA',
      },
    ],
  },
  {
    key: 'sales',
    label: 'Sales & Marketing',
    title: 'Vidyutek for Sales & Marketing',
    problem: 'LOST FOLLOW-UPS',
    dotClass: 'bg-dot-sales',
    tintBg: 'bg-tint-sales',
    tintText: 'text-on-tint-sales',
    desc: 'Qualify inbound demand, enrich account context, and orchestrate SLA-backed handoffs.',
    sla: '90 sec',
    slaNote: 'Speed to lead',
    coverage: '3.4x',
    coverageNote: 'Pipeline conversion',
    steps: [
      {
        num: '01',
        title: 'Intent Captured',
        summary: 'Aggregates demo requests, RFQs, and product usage signals.',
        icon: 'ads_click',
        system: 'HubSpot Â· Webhooks',
        rule: 'Deduplicates inbound contacts and matches domain against target account tiers.',
        output: 'Enriched Lead Record',
      },
      {
        num: '02',
        title: 'Account Enriched',
        summary: 'Appends plant count, ERP stack, and territory ownership.',
        icon: 'manage_search',
        system: 'Salesforce Â· Clearbit',
        rule: 'Resolves parent-child corporate hierarchies and existing open opportunities.',
        output: 'Territory Match: Tier 1',
      },
      {
        num: '03',
        title: 'AE Handoff Routed',
        summary: 'Books discovery slot and briefs the assigned rep in Slack.',
        icon: 'event_available',
        system: 'Salesforce Â· Calendly Â· Slack',
        rule: 'Assigns round-robin by region and triggers 15-minute SLA reminder if unclaimed.',
        output: 'Booked Discovery Call',
      },
      {
        num: '04',
        title: 'Attribution Synced',
        summary: 'Closes the loop on campaign ROI and quote velocity.',
        icon: 'insights',
        system: 'Salesforce Â· Looker',
        rule: 'Logs first-touch, multi-touch, and stage progression metrics automatically.',
        output: 'Live Funnel Attribution',
      },
    ],
  },
  {
    key: 'finance',
    label: 'Finance',
    title: 'Vidyutek for Finance',
    problem: 'MANUAL RECONCILIATION',
    dotClass: 'bg-dot-finance',
    tintBg: 'bg-tint-finance',
    tintText: 'text-on-tint-finance',
    desc: 'Automate 3-way invoice matching, exception routing, and month-end close checks.',
    sla: '2 days',
    slaNote: 'Faster month-end close',
    coverage: '98.4%',
    coverageNote: 'Touchless PO match',
    steps: [
      {
        num: '01',
        title: 'Invoice Ingested',
        summary: 'Extracts line items from PDF, EDI, and vendor portals.',
        icon: 'receipt_long',
        system: 'Email Â· EDI Â· Coupa',
        rule: 'Parses vendor tax IDs, SKUs, freight charges, and payment terms with 99.6% accuracy.',
        output: 'Structured Invoice JSON',
      },
      {
        num: '02',
        title: '3-Way Match',
        summary: 'Reconciles PO, goods receipt, and vendor invoice lines.',
        icon: 'compare_arrows',
        system: 'SAP FI Â· NetSuite',
        rule: 'Verifies unit price and received quantity within contracted tolerance bands.',
        output: 'Match Status: Verified',
      },
      {
        num: '03',
        title: 'Variance Resolved',
        summary: 'Routes price or quantity discrepancies to buyer & vendor.',
        icon: 'rule',
        system: 'Procurement Portal Â· Slack',
        rule: 'Isolates mismatched line items and requests credit memo without blocking clean lines.',
        output: 'Approved Payment Batch',
      },
      {
        num: '04',
        title: 'Ledger Posted',
        summary: 'Schedules ACH/wire run and archives tax-ready audit trail.',
        icon: 'account_balance',
        system: 'ERP General Ledger',
        rule: 'Posts journal entries with GL coding and attaches full 3-way match evidence.',
        output: 'Reconciled GL Entry',
      },
    ],
  },
  {
    key: 'support',
    label: 'Customer Support',
    title: 'Vidyutek for Customer Support',
    problem: 'SLOW RESPONSES',
    dotClass: 'bg-dot-support',
    tintBg: 'bg-tint-support',
    tintText: 'text-on-tint-support',
    desc: 'Triage tickets with live order and telemetry context so agents resolve issues on first touch.',
    sla: '6 min',
    slaNote: 'First-response SLA',
    coverage: '82%',
    coverageNote: 'First-contact resolution',
    steps: [
      {
        num: '01',
        title: 'Ticket Classified',
        summary: 'Detects urgency, product line, and customer SLA tier.',
        icon: 'support_agent',
        system: 'Zendesk Â· Intercom Â· Email',
        rule: 'Tags warranty claims, shipment delays, and P1 outages using intent classification.',
        output: 'Priority P1 Â· RMA Queue',
      },
      {
        num: '02',
        title: 'Context Assembled',
        summary: 'Pulls recent shipments, serial numbers, and ERP order status.',
        icon: 'inventory_2',
        system: 'ERP Â· WMS Â· Telemetry',
        rule: 'Attaches live carrier tracking and device error codes directly inside the ticket.',
        output: 'Unified Case Brief',
      },
      {
        num: '03',
        title: 'Guided Resolution',
        summary: 'Drafts accurate reply and triggers RMA or field dispatch.',
        icon: 'build_circle',
        system: 'ServiceNow Â· Field Ops',
        rule: 'Pre-fills replacement order or technician dispatch for one-click agent approval.',
        output: 'RMA #8821 Dispatched',
      },
      {
        num: '04',
        title: 'CSAT & Loop Closed',
        summary: 'Updates account health score and alerts CSM on trends.',
        icon: 'thumb_up',
        system: 'CRM Â· Gainsight',
        rule: 'Logs resolution time, root-cause tag, and post-ticket CSAT to account timeline.',
        output: 'Closed SLA Record',
      },
    ],
  },
]

const pillBase =
  'fn-pill inline-flex items-center gap-gutter-sm rounded-full border px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
const pillSelected = `${pillBase} border-outline-strong bg-primary text-on-primary`
const pillIdle = `${pillBase} border-outline bg-surface text-on-surface hover:border-outline-strong hover:bg-surface-subtle`

export const FunctionMatrix: React.FC = () => {
  const [activeFnKey, setActiveFnKey] = useState(FUNCTIONS[0].key)
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [playing, setPlaying] = useState(true)

  const activeFn = FUNCTIONS.find((fn) => fn.key === activeFnKey) ?? FUNCTIONS[0]
  const activeStep = activeFn.steps[activeStepIdx] ?? activeFn.steps[0]

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setActiveStepIdx((idx) => (idx + 1) % 4)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [playing, activeFnKey])

  return (
    <div className="flex w-full flex-col bg-surface font-body text-on-surface">
      {/* Editorial Header + Function Pill Switcher */}
      <section className="w-full border-b border-outline">
        <div className="mx-auto max-w-7xl px-gutter-lg pt-section pb-gutter-xl">
          <div className="flex flex-col gap-gutter-lg border-b border-outline pb-gutter-xl lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-gutter-sm">
              <span className="font-code text-code-sm uppercase text-ink-muted">
                ENTERPRISE FUNCTION MATRIX · 05 TEAMS
              </span>
              <h2 className="font-display text-display-lg-mobile text-on-surface text-balance md:text-display-lg">
                Built for the{' '}
                <em className="font-serif text-serif-accent-mobile font-normal italic md:text-serif-accent">
                  teams
                </em>{' '}
                that run the business.
              </h2>
              <p className="font-body text-body-lg text-ink-muted text-pretty max-w-prose">
                Pick a function to see the problem we solve and the workflow
                Vidyutek puts in place.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs lg:items-end">
              <span className="font-code text-code-sm uppercase text-ink-muted">
                SYSTEM INTEGRATIONS
              </span>
              <span className="font-body text-body-sm text-on-surface">
                Connected to your existing ERP, CRM and plant systems.
              </span>
            </div>
          </div>

          {/* Horizontal Capsule Function Selector Bar */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-lg"
            role="tablist"
            aria-label="Business functions"
          >
            {FUNCTIONS.map((fn) => {
              const isSelected = fn.key === activeFnKey
              return (
                <button
                  key={fn.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveFnKey(fn.key)
                    setActiveStepIdx(0)
                    setPlaying(true)
                  }}
                  className={isSelected ? pillSelected : pillIdle}
                >
                  <span
                    className={`w-2.5 h-2.5 shrink-0 rounded-full ${fn.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{fn.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Full-Width Horizontal Workflow Stage */}
      <section className="w-full border-b border-outline bg-surface">
        {/* Band 1: Full-Width Horizontal Function Summary, Metrics & CTAs */}
        <div className="w-full border-b border-outline bg-surface-subtle">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-gutter-lg py-gutter-xl lg:grid-cols-12">
            <div key={activeFn.key} className="flex flex-col gap-gutter-sm animate-content-enter lg:col-span-5">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span
                  className={`inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs font-code text-code-sm ${activeFn.tintBg} ${activeFn.tintText}`}
                >
                  <span
                    className={`w-2 h-2 shrink-0 rounded-full ${activeFn.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{activeFn.problem}</span>
                </span>
                <span className="font-code text-code-sm uppercase text-ink-muted">
                  LIVE ROUTING
                </span>
              </div>

              <h3 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                {activeFn.title}
              </h3>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                {activeFn.desc}
              </p>
            </div>

            {/* Horizontal Operational Clarity Metrics */}
            <div
              key={`${activeFn.key}-metrics`}
              className="grid animate-content-enter grid-cols-2 border border-outline bg-surface lg:col-span-4"
            >
              <div className="flex flex-col gap-gutter-xs border-r border-outline p-gutter-md">
                <span className="font-code text-code-sm uppercase text-ink-muted">
                  CYCLE TIME
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {activeFn.sla}
                </span>
                <span className="font-body text-body-sm text-ink-muted">
                  {activeFn.slaNote}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs p-gutter-md">
                <span className="font-code text-code-sm uppercase text-ink-muted">
                  AUDIT TRAIL
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {activeFn.coverage}
                </span>
                <span className="font-body text-body-sm text-ink-muted">
                  {activeFn.coverageNote}
                </span>
              </div>
            </div>

            {/* Capsule Action Row */}
            <div className="flex flex-wrap items-center gap-gutter-sm lg:col-span-3 lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-gutter-md font-label text-label-lg text-on-primary transition-colors duration-150 ease-out hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Book a Demo</span>
                <span
                  className="material-symbols-outlined text-body-md transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>

              <Link
                to="/solutions"
                className="group inline-flex items-center justify-center gap-gutter-sm rounded-full border border-outline-strong bg-surface px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface transition-colors duration-150 ease-out hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore solutions</span>
                <span
                  className="material-symbols-outlined text-body-md transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Band 2: Full-Width Horizontal 4-Step Milestone Timeline */}
        <div className="mx-auto flex max-w-7xl flex-col">
          {/* Pipeline Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline px-gutter-lg py-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${activeFn.dotClass} ${
                  playing ? 'animate-live-dot' : 'opacity-40'
                }`}
                aria-hidden="true"
              />
              <span className="font-code text-code-sm uppercase text-on-surface">
                EXECUTION TIMELINE
              </span>
              <span className="font-code text-code-sm text-ink-muted tabular-nums">
                · STEP 0{activeStepIdx + 1} / 04
              </span>
            </div>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-gutter-xs rounded-full border border-outline-strong bg-surface px-gutter-md py-gutter-xs font-code text-code-sm text-on-surface transition-colors duration-150 ease-out hover:bg-surface-subtle"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {playing ? 'pause' : 'play_arrow'}
                </span>
                <span>{playing ? 'PAUSE FLOW' : 'ANIMATE FLOW'}</span>
              </button>
            </div>
          </div>

          {/* Horizontal Milestone Timeline Track */}
          <div className="flex flex-col justify-center border-b border-outline bg-surface px-gutter-lg py-section">
            <div className="relative w-full py-gutter-md">
              {/* Continuous horizontal track across the 4 milestone columns */}
              <div
                className="absolute top-24 right-[12.5%] left-[12.5%] hidden h-0.5 bg-outline sm:block"
                aria-hidden="true"
              >
                <div
                  className={`relative h-full ${activeFn.dotClass}`}
                  style={{
                    width: `${(activeStepIdx / 3) * 100}%`,
                    transition: 'width 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <span
                    className={`absolute top-1/2 right-0 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full ${activeFn.dotClass}`}
                  />
                </div>
              </div>

              {/* 4 Milestone Columns */}
              <div className="relative grid grid-cols-1 gap-gutter-lg sm:grid-cols-4">
                {activeFn.steps.map((step, idx) => {
                  const isSelected = idx === activeStepIdx
                  const isPassed = idx <= activeStepIdx

                  return (
                    <button
                      key={`${activeFn.key}-${step.num}`}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setPlaying(false)
                        setActiveStepIdx(idx)
                      }}
                      className="group flex items-start gap-gutter-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:flex-col sm:items-center sm:text-center"
                    >
                      {/* Top Callout */}
                      <div className="order-2 flex min-h-14 flex-col justify-end gap-gutter-xs sm:order-1 sm:items-center">
                        <span
                          className={`font-code text-code-sm uppercase tabular-nums transition-colors duration-150 ${
                            isSelected ? 'text-on-surface' : 'text-ink-muted'
                          }`}
                        >
                          STEP {step.num}
                        </span>
                        <h4 className="font-title text-title-md text-on-surface transition-transform duration-150 group-hover:-translate-y-0.5">
                          {step.title}
                        </h4>
                      </div>

                      {/* Circular Milestone Node */}
                      <div className="relative z-10 order-1 flex shrink-0 items-center justify-center sm:order-2">
                        {isSelected && (
                          <span
                            className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-primary"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full transition-all duration-[220ms] ease-out ${
                            isSelected
                              ? `${activeFn.dotClass} scale-110 text-on-primary ring-4 ring-surface-muted`
                              : isPassed
                                ? 'bg-primary text-on-primary group-hover:scale-105'
                                : 'border border-outline-strong bg-surface text-ink-muted group-hover:scale-105 group-hover:bg-surface-subtle group-hover:text-on-surface'
                          }`}
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            {step.icon}
                          </span>
                        </span>
                      </div>

                      {/* Bottom Callout */}
                      <div className="order-3 flex flex-col items-start gap-gutter-sm sm:items-center">
                        <p className="font-body text-body-sm text-ink-muted text-pretty">
                          {step.summary}
                        </p>
                        <span
                          className={`inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs font-code text-code-sm transition-colors duration-150 ${
                            isSelected
                              ? `${activeFn.tintBg} text-on-surface`
                              : 'bg-surface-subtle text-ink-muted group-hover:text-on-surface'
                          }`}
                        >
                          {isSelected ? 'ACTIVE STEP' : 'VIEW RULE'}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Active Step Inspector Readout Band */}
          <div
            key={`${activeFn.key}-${activeStepIdx}`}
            className="animate-content-enter grid grid-cols-1 items-start gap-gutter-lg bg-surface-subtle px-gutter-lg py-gutter-lg md:grid-cols-12"
          >
            <div className="flex flex-col gap-gutter-xs md:col-span-4">
              <span className="font-code text-code-sm uppercase text-ink-muted">
                SYSTEM TOUCHPOINT
              </span>
              <span className="font-title text-title-md text-on-surface">
                {activeStep.system}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs md:col-span-5">
              <span className="font-code text-code-sm uppercase text-ink-muted">
                AUTOMATED RULE
              </span>
              <p className="font-body text-body-sm text-ink-muted">
                {activeStep.rule}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs md:col-span-3">
              <span className="font-code text-code-sm uppercase text-ink-muted">
                OUTPUT
              </span>
              <span className="font-code text-code-md text-on-surface">
                {activeStep.output}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Integration Ledger Strip */}
      <footer className="w-full bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-code text-code-sm uppercase text-ink-muted">
              CONNECTED STACK
            </span>
            <span className="font-body text-body-sm text-on-surface">
              SAP / Oracle ERP
            </span>
            <span className="text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="font-body text-body-sm text-on-surface">
              Salesforce / HubSpot CRM
            </span>
            <span className="text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="font-body text-body-sm text-on-surface">
              MES &amp; Plant Historians
            </span>
          </div>
          <span className="font-code text-code-sm text-ink-muted tabular-nums">
            ZERO RIP-AND-REPLACE
          </span>
        </div>
      </footer>
    </div>
  )
}
