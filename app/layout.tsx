import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { DemoProvider } from '@/context/DemoProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { DemoPanel } from '@/components/DemoPanel'

const anton = localFont({
  src: '../public/fonts/anton-latin.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-anton',
  display: 'swap',
  fallback: ['Impact', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

const inter = localFont({
  src: '../public/fonts/inter-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

// __3EDIT_SEO_SCHEMA__
const __3EDIT_SEO_SCHEMA__ = "{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"SMACKGYM\",\"description\":\"SMACKGYM is your personal fitness and sports performance coach, bringing personalised training, nutrition, recovery and progress into one connected coaching experience for individuals, athletes, coaches and sports organisations.\",\"sameAs\":[\"https://www.instagram.com/smackgym/\",\"https://www.facebook.com/smackgym/\",\"https://www.tiktok.com/@smackgym?lang=en\",\"https://www.youtube.com/@SMACKGYM\"]}"

export const metadata: Metadata = {
  verification: { google: "wHEpzW2IsC17PkROxUXT0KUyvtTRIPNwcT7v_YPsycU" },
  icons: {
    icon: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-37-00-8b5b503644f12b66e74e.png",
    shortcut: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-37-00-8b5b503644f12b66e74e.png",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ),
  title: {
    default: 'SMACKGYM | Know What to Do Next',
    template: '%s | SMACKGYM',
  },
  description:
    "SMACKGYM is your personal fitness and sports performance coach.",
  keywords: [
    'SMACKGYM',
    'sports performance',
    'personal training app',
    'performance check',
    '30-day fitness experience',
    'fitness coaching marketplace',
    'sports organisations',
    'founding athletes',
  ],
  openGraph: {
    title: 'SMACKGYM | Know What to Do Next',
    description:
      'Your personal fitness and sports performance coach. Discover your free Personal Performance Report and unlock 30 days of complimentary access when the app becomes available.',
    type: 'website',
    siteName: 'SMACKGYM',
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="bg-ink font-sans text-white antialiased">
        <DemoProvider>
          <a
            href="#main-content"
            className="sr-only z-[60] rounded-full bg-lime px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to main content
          </a>
          <Header />
          {/* __3EDIT_SEO_SCHEMA__ */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: __3EDIT_SEO_SCHEMA__ }} />
        <main id="main-content" className="min-h-screen pt-[72px]">
            {children}
          </main>
          <Footer />
          <DemoPanel />
        </DemoProvider>
      </body>
    </html>
  )
}
