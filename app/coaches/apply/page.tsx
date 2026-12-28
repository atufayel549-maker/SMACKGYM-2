import type { Metadata } from 'next'
import { CoachApplicationForm } from '@/components/coaches/CoachApplicationForm'

export const metadata: Metadata = {
  openGraph: {
    title: "Bring Your Coaching Expertise to SMACKGYM",
    description: "Interested in shaping SMACKGYM? Apply as a Founding Coach and tell the team about your experience, qualifications and coaching business.",
  },
  keywords: "founding coach application, smackgym coaches, coaching qualifications, coaching business, coaching technology",
  title: { absolute: "Apply as a Founding Coach — SMACKGYM" },
  description:
    "Apply as a SMACKGYM Founding Coach. Share your coaching background, qualifications and interest in testing planned technology for team review.",
}

export default function CoachApplyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Apply as a Founding Coach — SMACKGYM",
            description:
              "Apply to become a SMACKGYM Founding Coach and share your coaching background and qualifications for review.",
            url: "/",
          }),
        }}
      />
      <CoachApplicationForm />
    </>
  )
}
