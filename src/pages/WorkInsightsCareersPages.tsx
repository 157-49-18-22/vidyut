import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { INSIGHTS_ARTICLES } from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import {
  BracketTag,
  Reveal,
  SectionEyebrow,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives'

export const OurWorkPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        tag="OUR WORK"
        title="Problems solved, not just projects delivered"
        subtitle="Every engagement is structured around measurable operational outcomes: Client or industry → Challenge → Solution → Technology → Measured result."
        ctaText="Discuss Your Project"
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="01" label="DELIVERY STRUCTURE" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1322] sm:text-4xl">
              How we document impact
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#0A1322]/70">
              Case studies are published only with client permission and
              verified results.
            </p>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { step: '01', title: 'Client or industry', desc: 'Operational context and scale.' },
              { step: '02', title: 'Challenge', desc: 'The bottleneck or manual gap.' },
              { step: '03', title: 'Solution', desc: 'Workflow and system architecture.' },
              { step: '04', title: 'Technology', desc: 'AI, cloud, or automation stack.' },
              { step: '05', title: 'Measured result', desc: 'Verified impact in production.' },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-6">
                  <div className="font-mono text-xs font-bold text-[#00839E]">
                    {item.step}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0A1322]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0A1322]/70">{item.desc}</p>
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

export const InsightsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>()
  const activeArticle = slug
    ? INSIGHTS_ARTICLES.find((a) => a.slug === slug)
    : undefined

  if (activeArticle) {
    return (
      <div>
        <PageHeader
          tag={activeArticle.category.toUpperCase()}
          title={activeArticle.title}
          subtitle={activeArticle.summary}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow index="NOTE" label="KEY TAKEAWAYS" />
              <div className="space-y-4">
                {activeArticle.points.map((pt, idx) => (
                  <div
                    key={pt}
                    className="flex items-start gap-4 rounded-xl border border-[#0A1322]/10 bg-[#F6F9FC] p-5"
                  >
                    <span className="font-mono text-xs font-bold text-[#00839E] mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-base leading-relaxed text-[#0A1322]/85">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link
                  to="/insights"
                  className="font-mono text-xs uppercase tracking-wider text-[#00839E] hover:text-[#0A1322]"
                >
                  ← Back to Insights
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <FinalCta />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        tag="INSIGHTS"
        title="Practical thinking for enterprise leaders"
        subtitle="Field notes for systems that have to work."
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {INSIGHTS_ARTICLES.map((article) => (
              <StaggerItem key={article.slug}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7 transition hover:border-[#00839E]/50 hover:bg-white hover:shadow-lg hover:shadow-[#0A1322]/5"
                >
                  <div>
                    <BracketTag>{article.category}</BracketTag>
                    <h2 className="mt-4 text-2xl font-bold text-[#0A1322] group-hover:text-[#00839E] transition">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#0A1322]/70">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-[#00839E]">
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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

export const CareersPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div>
      <PageHeader
        tag="CAREERS"
        title="Build things that matter"
        subtitle="Work on real industrial problems, take ownership early and keep learning."
      />

      <section className="border-b border-[#0A1322]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                <SectionEyebrow index="01" label="WHY JOIN US" />
                <p className="text-sm leading-relaxed text-[#0A1322]/75">
                  Work directly on AI, cloud, and automation systems that run in
                  real industrial environments — with early ownership and
                  continuous learning.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                <SectionEyebrow index="02" label="OPEN ROLES" />
                <p className="text-sm leading-relaxed text-[#0A1322]/75">
                  We hire engineers across AI, cloud architecture, full-stack
                  enterprise systems, and industrial automation. Share your
                  profile below.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="h-full rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7">
                <SectionEyebrow index="03" label="INTERNSHIPS" />
                <p className="text-sm leading-relaxed text-[#0A1322]/75">
                  Hands-on engineering internships working alongside our product
                  and delivery teams on production problems.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="bg-[#F6F9FC] py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="04" label="APPLICATION FORM" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1322]">
              Apply to Vidyutek
            </h2>

            {submitted ? (
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#00839E]/30 bg-white p-6">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#00839E]" />
                <div>
                  <h3 className="font-semibold text-[#0A1322]">
                    Application received
                  </h3>
                  <p className="mt-1 text-sm text-[#0A1322]/70">
                    Thank you for applying. Our team will review your details
                    and reach out if there is a fit.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="mt-8 space-y-4 rounded-2xl border border-[#0A1322]/10 bg-white p-7"
              >
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#0A1322]/65">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#0A1322]/65">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#0A1322]/65">
                      Track *
                    </label>
                    <select className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none">
                      <option>Full-time Role</option>
                      <option>Internship</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#0A1322]/65">
                    Portfolio / GitHub / LinkedIn URL *
                  </label>
                  <input
                    required
                    type="url"
                    className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#0A1322]/65">
                    Note
                  </label>
                  <textarea
                    rows={3}
                    className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1322] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#111D33]"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="h-4 w-4 text-[#00D8FF]" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
