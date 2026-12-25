import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'

export interface LegalSection {
  id: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

interface LegalPageProps {
  eyebrow: string
  title: string
  description: string
  lastUpdated: string
  sections: LegalSection[]
}

export function LegalPage({
  eyebrow,
  title,
  description,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <>
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.07] px-4 py-2 text-xs font-semibold text-amber-100">
          <FileText size={14} aria-hidden="true" />
          Draft for pre-launch review · {lastUpdated}
        </span>
      </PageIntro>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-10">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="eyebrow">On this page</p>
              <nav aria-label="Document sections" className="mt-4 space-y-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-2 py-1.5 text-sm text-muted transition hover:bg-ink hover:text-lime"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-line pt-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  Back to homepage
                </Link>
              </div>
            </div>
            <p className="mt-4 rounded-2xl border border-line bg-surface/60 p-4 text-xs leading-5 text-muted/70">
              This draft explains how the pre-launch demonstration is intended
              to work and the areas that will be finalised before a live
              commercial launch. It is not final legal advice.
            </p>
          </aside>

          <article className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-9">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-b border-line py-7 first:pt-0 last:border-0 last:pb-0"
              >
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-sm leading-7 text-muted sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-6 text-[#D7DDDA] sm:text-base sm:leading-7"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
