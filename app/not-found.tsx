import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { ButtonLink } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <PageIntro
        eyebrow="404 / Off route"
        title={
          <>
            This page missed
            <br />
            <span className="text-lime">the session.</span>
          </>
        }
        description="The page you were looking for does not exist in this pre-launch demonstration. Head back home or jump straight into your free Performance Score."
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            Back to homepage
            <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/assessment" variant="secondary">
            Start free assessment
          </ButtonLink>
        </div>
      </PageIntro>
    </>
  )
}
