import React from 'react'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { Reveal, SectionEyebrow, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

const VALUES = [
  'Ownership',
  'Clarity',
  'Craftsmanship',
  'Integrity',
  'Continuous learning',
]

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        tag="ABOUT US"
        title="Technology with a sense of purpose"
        subtitle="Vidyutek takes its name from vidyut, the Sanskrit word for electricity. Like electricity, good technology works reliably in the background and powers everything around it. We were created to bring that standard to enterprise AI, cloud and automation."
        ctaText="Start a Conversation"
      />

      <section className="border-b border-[#0f172a]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-8">
                <SectionEyebrow index="01" label="MISSION" />
                <p className="text-xl font-semibold leading-relaxed text-[#0f172a]">
                  Make advanced technology practical and dependable for every
                  industry.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-[#00dffc]/40 bg-[#0f172a] p-8 text-white">
                <SectionEyebrow index="02" label="VISION" dark />
                <p className="text-xl font-semibold leading-relaxed text-white">
                  To be a trusted technology partner for intelligent
                  enterprises, from India to the world.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F9FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="03" label="VALUES" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              How we build and operate
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((val, idx) => (
              <StaggerItem key={val}>
                <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-white p-6">
                  <div className="font-mono text-xs font-bold text-[#028aa5]">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0f172a]">
                    {val}
                  </h3>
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
