import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react'
import { FAQS, INDUSTRIES } from '../data/content'
import { PageHeader } from '../components/PageHeader'
import { FinalCta } from '../components/FinalCta'
import { Reveal, SectionEyebrow } from '../components/MotionPrimitives'

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div>
      <PageHeader
        tag="CONTACT"
        title="Let’s talk about what you want to improve"
        subtitle="Share a few details and our team will get in touch."
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {submitted ? (
              <div className="flex items-start gap-4 rounded-2xl border border-[#00839E]/35 bg-[#F6F9FC] p-8">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-[#00839E]" />
                <div>
                  <h2 className="text-xl font-bold text-[#0A1322]">
                    Enquiry Sent
                  </h2>
                  <p className="mt-2 text-base text-[#0A1322]/75">
                    Thank you. We have received your enquiry and will contact
                    you shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="space-y-5 rounded-2xl border border-[#0A1322]/10 bg-[#F6F9FC] p-7 sm:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Work email *
                    </label>
                    <input
                      required
                      type="email"
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Company *
                    </label>
                    <input
                      required
                      type="text"
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Industry *
                    </label>
                    <select
                      required
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    >
                      {INDUSTRIES.map((i) => (
                        <option key={i.slug} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                      Service of interest *
                    </label>
                    <select
                      required
                      className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                    >
                      <option>Artificial Intelligence</option>
                      <option>Cloud</option>
                      <option>Automation</option>
                      <option>Enterprise Solutions</option>
                      <option>Solar Image Vault</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A1322]/70">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="mt-1.5 w-full rounded-lg border border-[#0A1322]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#00839E] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#0A1322]/75">
                  <input
                    required
                    type="checkbox"
                    className="mt-0.5 rounded border-[#0A1322]/30 accent-[#00839E]"
                  />
                  <span>
                    I consent to Vidyutek Solutions contacting me regarding this
                    enquiry.
                  </span>
                </label>

                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#0A1322] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#111D33]"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="h-4 w-4 text-[#00D8FF] transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export const FaqsPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div>
      <PageHeader
        tag="FAQS"
        title="Everything worth knowing."
        subtitle="Clear answers about how we assess, build and integrate enterprise AI, cloud and automation."
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-[#0A1322]/10 bg-[#F6F9FC]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-[#0A1322]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#00839E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#0A1322]/8 bg-white px-6 py-4 text-sm leading-relaxed text-[#0A1322]/75">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      <FinalCta />
    </div>
  )
}

export const LegalPage: React.FC<{ title: string }> = ({ title }) => (
  <div>
    <PageHeader
      tag="LEGAL"
      title={title}
      subtitle="Vidyutek Solutions (vidyutek.in)"
    />
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionEyebrow index="01" label="NOTICE" />
        <p className="text-base leading-relaxed text-[#0A1322]/75">
          This page is a placeholder for the final legal documentation to be
          reviewed and published prior to production launch.
        </p>
      </div>
    </section>
  </div>
)
