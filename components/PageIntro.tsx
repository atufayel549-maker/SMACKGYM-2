import type { ReactNode } from 'react'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  description?: string
  children?: ReactNode
}

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:56px_56px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-lime/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title mx-auto mt-5 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  )
}
