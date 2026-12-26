import React from 'react'
import {
  AI_SERVICES,
  AUTOMATION_SERVICES,
  CLOUD_SERVICES,
  ENTERPRISE_DELIVERY_PROCESS,
  ENTERPRISE_SOLUTIONS,
} from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { Reveal, SectionEyebrow, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

type ServiceVariant = 'ai' | 'cloud' | 'automation' | 'enterprise'

export const ServiceDetailPage: React.FC<{ variant: ServiceVariant }> = ({
  variant,
}) => {
  if (variant === 'ai') {
    return (
      <div>
        <PageHeader
          tag="ARTIFICIAL INTELLIGENCE"
          title="AI that earns its place in your business"
          subtitle="Useful AI is connected to your data, fits your workflow and can be measured. We build for that standard."
          ctaText="Discuss Your AI Use Case"
        />
        <section className="border-b border-[#0A1322]/10 bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow index="01" label="SERVICES" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0A1322] sm:text-4xl">
                AI capabilities built for production
              </h2>
            </Reveal>
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {AI_SERVICES.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                    <div className="font-mono text-xs text-[#00839E]">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0A1322]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0A1322]/70">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        <section className="bg-[#F6F9FC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-2xl border border-[#0A1322]/10 bg-white p-8 sm:p-12">
                <SectionEyebrow index="02" label="RESPONSIBLE AI" />
                <h2 className="text-2xl font-bold text-[#0A1322] sm:text-3xl">
                  Built with accountability
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#0A1322]/75">
                  Human oversight, role-based data access, testing before
                  release and monitoring after it.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <FinalCta buttonText="Discuss Your AI Use Case" />
      </div>
    )
  }

  if (variant === 'cloud') {
    return (
      <div>
        <PageHeader
          tag="CLOUD"
          title="Cloud that is secure, resilient and cost-aware"
          subtitle="We help you move with a plan, run with visibility and pay for what you actually need."
          ctaText="Request a Cloud Assessment"
        />
        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow index="01" label="SERVICES" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0A1322] sm:text-4xl">
                Cloud architecture and operations
              </h2>
            </Reveal>
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CLOUD_SERVICES.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                    <div className="font-mono text-xs text-[#00839E]">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0A1322]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0A1322]/70">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
        <FinalCta buttonText="Request a Cloud Assessment" />
      </div>
    )
  }

  if (variant === 'automation') {
    return (
      <div>
        <PageHeader
          tag="AUTOMATION"
          title="Let your people do work that needs people"
          subtitle="Manual entry, chasing approvals and copying between systems cost more than they appear to. We automate them end to end."
          ctaText="Find Your First Automation"
        />
        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow index="01" label="SERVICES" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0A1322] sm:text-4xl">
                End-to-end workflow and industrial automation
              </h2>
            </Reveal>
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {AUTOMATION_SERVICES.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                    <div className="font-mono text-xs text-[#00839E]">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0A1322]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0A1322]/70">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
        <FinalCta buttonText="Find Your First Automation" />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        tag="ENTERPRISE SOLUTIONS"
        title="Software shaped to your business, not the other way round"
        subtitle="When ready-made tools force compromises, we build what your operation needs."
        ctaText="Scope Your Solution"
      />
      <section className="border-b border-[#0A1322]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="01" label="SOLUTIONS" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1322] sm:text-4xl">
              Custom enterprise platforms
            </h2>
          </Reveal>
          <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ENTERPRISE_SOLUTIONS.map((sol, idx) => (
              <StaggerItem key={sol}>
                <div className="flex items-start gap-4 rounded-xl border border-[#0A1322]/10 bg-[#F6F9FC] p-6">
                  <span className="font-mono text-xs font-semibold text-[#00839E]">
                    0{idx + 1}
                  </span>
                  <span className="text-base font-semibold text-[#0A1322]">
                    {sol}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-[#0A1322] py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="02" label="DELIVERY PROCESS" dark />
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Structured from discovery to rollout
            </h2>
          </Reveal>
          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ENTERPRISE_DELIVERY_PROCESS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#111D33]/75 p-6">
                  <div className="font-mono text-xs font-bold text-[#00D8FF]">
                    {p.step}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {p.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <FinalCta buttonText="Scope Your Solution" />
    </div>
  )
}
