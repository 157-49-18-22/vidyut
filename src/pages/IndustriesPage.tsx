import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { INDUSTRIES } from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { BracketTag, Reveal, SectionEyebrow, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

export const IndustriesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>()
  const activeIndustry = slug
    ? INDUSTRIES.find((i) => i.slug === slug)
    : undefined

  if (activeIndustry) {
    return (
      <div>
        <PageHeader
          tag={`INDUSTRY · ${activeIndustry.name.toUpperCase()}`}
          title={activeIndustry.headline}
          subtitle={`Tailored AI, cloud and automation solutions for ${activeIndustry.name}.`}
          ctaText="Start a Conversation"
        />

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              {activeIndustry.challenges && (
                <Reveal>
                  <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-7">
                    <SectionEyebrow index="01" label="CHALLENGES" />
                    <ul className="space-y-3">
                      {activeIndustry.challenges.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0f172a]/85"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f172a]/40" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              <Reveal delay={0.08}>
                <div className="h-full rounded-2xl border border-[#00dffc]/40 bg-[#0f172a] p-7 text-white">
                  <SectionEyebrow index="02" label="WHAT WE BUILD" dark />
                  <ul className="space-y-3">
                    {activeIndustry.whatWeBuild.map((w) => (
                      <li
                        key={w}
                        className="flex items-start gap-2.5 text-sm font-medium text-white/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00dffc]" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {activeIndustry.outcomes && (
                <Reveal delay={0.16}>
                  <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-7">
                    <SectionEyebrow index="03" label="OUTCOMES WE TARGET" />
                    <ul className="space-y-3">
                      {activeIndustry.outcomes.map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0f172a]/85"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#028aa5]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>

            <div className="mt-12">
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#028aa5] hover:text-[#0f172a]"
              >
                <span>← All industries</span>
              </Link>
            </div>
          </div>
        </section>

        <FinalCta />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        tag="INDUSTRIES"
        title="Tailored to your industry."
        subtitle="Enterprise technology designed around the realities of your sector."
        ctaText="Start a Conversation"
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, idx) => (
              <StaggerItem key={ind.slug}>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-6 transition hover:border-[#028aa5]/50 hover:bg-white hover:shadow-lg hover:shadow-[#0f172a]/5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#028aa5]">
                        0{idx + 1}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#0f172a]/30 transition-transform group-hover:translate-x-1 group-hover:text-[#028aa5]" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#0f172a]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#0f172a]/70">
                      {ind.headline}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#0f172a]/10">
                    <BracketTag>Explore sector</BracketTag>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <FinalCta />
    </div>
  )
}
