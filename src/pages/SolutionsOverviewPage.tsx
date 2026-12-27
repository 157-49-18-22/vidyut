import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Cloud, Cpu, Layers, Workflow } from 'lucide-react'
import { ENGAGEMENT_MODELS } from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { BracketTag, Reveal, SectionEyebrow, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

const SOLUTION_CARDS = [
  {
    title: 'Artificial Intelligence',
    desc: 'Useful AI is connected to your data, fits your workflow and can be measured. We build for that standard.',
    href: '/solutions/ai',
    icon: Cpu,
  },
  {
    title: 'Cloud',
    desc: 'We help you move with a plan, run with visibility and pay for what you actually need.',
    href: '/solutions/cloud',
    icon: Cloud,
  },
  {
    title: 'Automation',
    desc: 'Manual entry, chasing approvals and copying between systems cost more than they appear to. We automate them end to end.',
    href: '/solutions/automation',
    icon: Workflow,
  },
  {
    title: 'Enterprise Solutions',
    desc: 'When ready-made tools force compromises, we build what your operation needs.',
    href: '/solutions/enterprise',
    icon: Layers,
  },
]

export const SolutionsOverviewPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        tag="SERVICES OVERVIEW"
        title="From strategy to running systems"
        subtitle="Most transformation efforts stall between the presentation and production. Vidyutek covers the whole distance: advice, engineering, integration and support under one accountable team."
        ctaText="Start a Conversation"
      />

      <section className="border-b border-[#0f172a]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="01" label="SOLUTIONS" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Core engineering capabilities
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {SOLUTION_CARDS.map((card) => (
              <StaggerItem key={card.href}>
                <Link
                  to={card.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-8 transition hover:border-[#028aa5]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0f172a]/5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f172a] text-[#00dffc]">
                        <card.icon className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#0f172a]/30 transition-transform group-hover:translate-x-1 group-hover:text-[#028aa5]" />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-[#0f172a]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0f172a]/70">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#0f172a]/10">
                    <BracketTag>Explore {card.title}</BracketTag>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-[#F6F9FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="02" label="ENGAGEMENT MODELS" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              How we work with your team
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <StaggerItem key={model.title}>
                <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-white p-6">
                  <div className="font-mono text-xs text-[#028aa5]">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0f172a]">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0f172a]/70">
                    {model.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <FinalCta />
    </div>
  )
}
