import React from 'react'
import { CensosButton, Reveal, SectionEyebrow } from './MotionPrimitives'

export const FinalCta: React.FC<{
  heading?: string
  text?: string
  buttonText?: string
  href?: string
}> = ({
  heading = 'Bring intelligence into your business.',
  text = 'From one workflow to the whole enterprise, we help turn opportunities into measurable outcomes.',
  buttonText = 'Start a Conversation',
  href = '/contact',
}) => {
    return (
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0f172a] py-24 text-white">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 223, 252,0.6) 0%, rgba(2, 138, 165,0.15) 60%, transparent 80%)',
          }}
        />
        <div className="relative w-full px-6 sm:px-12 lg:px-16">
          <Reveal>
            <div className="max-w-3xl">
              <SectionEyebrow index="NEXT" label="LET'S WORK" badge />
              <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {heading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                {text}
              </p>
              <div className="mt-9">
                <CensosButton to={href} variant="light">
                  {buttonText}
                </CensosButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    )
  }
