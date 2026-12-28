import React from 'react'
import { motion } from 'framer-motion'
import { Bot, CheckCircle2, Cpu, UserCheck, Workflow } from 'lucide-react'

/**
 * Live animated telemetry/workflow micro-visuals for each layer
 * of the 2-- VIDYUTEK FRAMEWORK cards.
 */
export const FrameworkLayerVisual: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    // 01: Intelligent Operations — Live 3-Node Automated Workflow Pipeline
    return (
      <div className="relative flex min-h-[13rem] sm:h-56 flex-col justify-between overflow-hidden border-t border-[#0f172a]/10 bg-[#0b1120] p-4 sm:p-6 text-white sm:px-8">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(0, 223, 252, 0.14), transparent 55%), radial-gradient(circle at 18% 85%, rgba(2, 138, 165, 0.18), transparent 55%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#00dffc]">
          <span>LIVE WORKFLOW PIPELINE</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00dffc]/35 bg-[#00dffc]/10 px-2.5 py-0.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00dffc]" />
            AUTO-ROUTED
          </span>
        </div>

        {/* 3 Connected Nodes with Flowing Cyan Packet */}
        <div className="relative z-10 my-auto grid grid-cols-3 items-center gap-2 sm:gap-3">
          {/* Animated Connector Track */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 -z-10 h-[2px] -translate-y-1/2 bg-white/15">
            <motion.div
              animate={{ x: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-14 rounded-full bg-gradient-to-r from-transparent via-[#00dffc] to-transparent shadow-[0_0_12px_#00dffc]"
            />
          </div>

          {[
            { label: '01 INGEST', title: 'ERP / Plant Event', icon: Workflow },
            { label: '02 VERIFY', title: 'Policy Engine', icon: Cpu },
            { label: '03 ACTION', title: 'Synced & Logged', icon: CheckCircle2 },
          ].map((node, i) => {
            const NodeIcon = node.icon
            return (
              <motion.div
                key={node.label}
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 2.8,
                  delay: i * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="rounded-xl border border-white/15 bg-[#0f172a]/95 p-2 sm:p-3 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] sm:text-[9px] tracking-wider text-[#00dffc]">
                    {node.label}
                  </span>
                  <NodeIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#00dffc]" />
                </div>
                <div className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-xs font-semibold leading-tight text-white">
                  {node.title}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/55">
          <span>ZERO MANUAL HANDOFFS</span>
          <span className="text-[#00dffc]">LATENCY &lt; 140MS</span>
        </div>
      </div>
    )
  }

  if (index === 1) {
    // 02: Intelligent Decisions — Live Predictive Telemetry & Forecast Curve
    return (
      <div className="relative flex min-h-[13rem] sm:h-56 flex-col justify-between overflow-hidden border-t border-[#0f172a]/10 bg-[#0b1120] p-4 sm:p-6 text-white sm:px-8">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(0, 223, 252, 0.14), transparent 55%), radial-gradient(circle at 18% 85%, rgba(2, 138, 165, 0.18), transparent 55%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="text-[#00dffc]">PREDICTIVE SIGNAL STREAM</span>
          <span className="text-white/65">CONFIDENCE: 99.2%</span>
        </div>

        {/* Animated SVG Forecast Curve + Live Bars */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-4">
          <div className="col-span-8">
            <svg viewBox="0 0 360 96" className="h-24 w-full overflow-visible">
              <defs>
                <linearGradient id="decision-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00dffc" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#00dffc" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 78 C 45 72, 70 46, 115 52 C 160 58, 195 26, 240 30 C 285 34, 315 12, 360 10 L 360 96 L 0 96 Z"
                fill="url(#decision-area)"
              />
              <motion.path
                d="M0 78 C 45 72, 70 46, 115 52 C 160 58, 195 26, 240 30 C 285 34, 315 12, 360 10"
                fill="none"
                stroke="#00dffc"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.3 }}
                animate={{ pathLength: [0.3, 1, 1] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="360"
                cy="10"
                r="4.5"
                fill="#00dffc"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </svg>
          </div>

          <div className="col-span-4 space-y-2">
            {[
              { label: 'THROUGHPUT', val: '+28%', pct: '84%' },
              { label: 'ANOMALY RISK', val: 'LOW', pct: '22%' },
            ].map((bar) => (
              <div
                key={bar.label}
                className="rounded-lg border border-white/12 bg-[#0f172a]/90 p-2"
              >
                <div className="flex justify-between font-mono text-[9px] text-white/70">
                  <span>{bar.label}</span>
                  <span className="text-[#00dffc]">{bar.val}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: '20%' }}
                    animate={{ width: bar.pct }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    className="h-full rounded-full bg-[#00dffc]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/55">
          <span>LIVE ANOMALY DETECTION</span>
          <span className="text-[#00dffc]">RECOMMENDATION READY</span>
        </div>
      </div>
    )
  }

  // 03: Intelligent Workforce — Human + AI Copilot Collaboration Stage
  return (
    <div className="relative flex h-56 flex-col justify-between overflow-hidden border-t border-[#0f172a]/10 bg-[#0b1120] p-6 text-white sm:px-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(0, 223, 252, 0.14), transparent 60%), radial-gradient(circle at 15% 85%, rgba(2, 138, 165, 0.18), transparent 55%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#00dffc]">
        <span>HUMAN + COPILOT HANDOFF</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00dffc]/35 bg-[#00dffc]/10 px-2.5 py-0.5">
          VERIFIED
        </span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-between gap-4">
        <div className="flex-1 rounded-xl border border-white/15 bg-[#0f172a]/95 p-3.5">
          <div className="flex items-center gap-2 font-mono text-[9px] text-white/60">
            <UserCheck className="h-3.5 w-3.5 text-[#00dffc]" />
            <span>TEAM LEAD</span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-white">
            &ldquo;Summarize shift variance &amp; dispatch report.&rdquo;
          </p>
        </div>

        <motion.div
          animate={{ scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00dffc]/60 bg-[#00dffc]/15 text-[#00dffc] shadow-[0_0_20px_rgba(0,223,252,0.3)]"
        >
          <Bot className="h-4 w-4" />
        </motion.div>

        <div className="flex-1 rounded-xl border border-[#00dffc]/40 bg-[#0f172a]/95 p-3.5">
          <div className="flex items-center justify-between font-mono text-[9px] text-[#00dffc]">
            <span>VIDYUTEK COPILOT</span>
            <span>SYNCED</span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-white/90">
            Drafted summary + audit log ready for 1-click sign-off.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/55">
        <span>HUMAN-IN-THE-LOOP</span>
        <span className="text-[#00dffc]">AUDIT-READY</span>
      </div>
    </div>
  )
}
