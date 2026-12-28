import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import {
  SiInstagram,
  SiTiktok,
  SiX,
  SiYoutube,
} from '@icons-pack/react-simple-icons'
import { Brand } from '@/components/Brand'
import { ButtonLink } from '@/components/ui/Button'

const EXPLORE_LINKS = [
  { label: '30 Days Free', href: '/30-days' },
  { label: 'Performance Check', href: '/assessment' },
  { label: 'Training Profile', href: '/customer-discovery' },
  { label: 'For Coaches', href: '/coaches' },
  { label: 'For Organisations', href: '/partners' },
  { label: 'For Creators', href: '/creators' },
  { label: 'Founding Athletes', href: '/founding-athletes' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: SiInstagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/', Icon: SiTiktok },
  { label: 'YouTube', href: 'https://www.youtube.com/', Icon: SiYoutube },
  { label: 'X', href: 'https://x.com/', Icon: SiX },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0B0D0D]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-md">
            <Brand />
            <p className="mt-5 text-sm leading-6 text-muted">
              Your Personal Fitness &amp; Sports Performance Coach.
            </p>
            <p className="mt-5 font-display text-2xl uppercase leading-none text-white">
              Know what to do <span className="text-lime">next.</span>
            </p>
            <ButtonLink href="/early-access" className="mt-6">
              Join the waiting list
              <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-lime hover:text-lime"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-muted/70">
              Social channels will launch alongside SMACKGYM.
            </p>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-3.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Information</p>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted transition hover:text-white"
                >
                  Privacy information
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted transition hover:text-white"
                >
                  Terms of use
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-sm text-muted transition hover:text-white"
                >
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link
                  href="/early-access"
                  className="text-sm text-muted transition hover:text-white"
                >
                  Join the waiting list
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs leading-5 text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SMACKGYM. All rights reserved.</p>
          <p>
            Pre-launch demonstration website. Features shown are planned product
            capabilities and may change before release.
          </p>
        </div>
      </div>
    </footer>
  )
}
