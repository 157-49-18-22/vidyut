import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BracketTag, EnergyHeroBackdrop, Reveal } from './MotionPrimitives'

interface PageHeaderProps {
  tag: string
  title: string
  subtitle: string
  ctaText?: string
  ctaHref?: string
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  tag,
  title,
  subtitle,
  ctaText,
  ctaHref = '/contact',
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#0f172a]/10 bg-white pt-20 pb-20 sm:pt-24 sm:pb-24">
      <EnergyHeroBackdrop />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <BracketTag>{tag}</BracketTag>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0f172a]/70 sm:text-xl">
            {subtitle}
          </p>
          {ctaText && (
            <div className="mt-8">
              <Link
                to={ctaHref}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#0f172a] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#111D33]"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4 text-[#00dffc] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
