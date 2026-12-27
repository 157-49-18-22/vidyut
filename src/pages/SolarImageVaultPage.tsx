import React from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SOLAR_IMAGE_VAULT } from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { Reveal, SectionEyebrow, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'

export const SolarImageVaultPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        tag="PRODUCT · SOLAR IMAGE VAULT"
        title={SOLAR_IMAGE_VAULT.headline}
        subtitle={SOLAR_IMAGE_VAULT.subheadline}
        ctaText={SOLAR_IMAGE_VAULT.cta}
      />

      {/* Problem & Solution */}
      <section className="border-b border-[#0f172a]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-8">
                <SectionEyebrow index="01" label="THE PROBLEM" />
                <p className="text-lg leading-relaxed text-[#0f172a]/85">
                  {SOLAR_IMAGE_VAULT.problem}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-[#00dffc]/40 bg-[#0f172a] p-8 text-white">
                <SectionEyebrow index="02" label="THE SOLUTION" dark />
                <p className="text-lg leading-relaxed text-white/90">
                  {SOLAR_IMAGE_VAULT.solution}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-[#0f172a]/10 bg-[#F6F9FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="03" label="FEATURES" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Built for plant reliability
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLAR_IMAGE_VAULT.features.map((feature) => (
              <StaggerItem key={feature}>
                <div className="flex items-start gap-3.5 rounded-xl border border-[#0f172a]/10 bg-white p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#028aa5]" />
                  <span className="text-base font-medium text-[#0f172a]">
                    {feature}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-[#0f172a]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="04" label="HOW IT WORKS" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              From inspection station to instant retrieval
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOLAR_IMAGE_VAULT.howItWorks.map((step, idx) => (
              <StaggerItem key={step}>
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#028aa5]">
                      0{idx + 1}
                    </span>
                    {idx < SOLAR_IMAGE_VAULT.howItWorks.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-[#0f172a]/30 lg:block" />
                    )}
                  </div>
                  <p className="mt-4 text-base font-semibold text-[#0f172a]">
                    {step}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-2xl border border-[#0f172a]/10 bg-[#F6F9FC] p-7">
              <div className="font-mono text-xs uppercase tracking-wider text-[#028aa5]">
                Who it is for
              </div>
              <p className="mt-2 text-lg font-medium text-[#0f172a]">
                {SOLAR_IMAGE_VAULT.whoItIsFor}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta buttonText={SOLAR_IMAGE_VAULT.cta} />
    </div>
  )
}
