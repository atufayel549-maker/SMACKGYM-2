import type { MetadataRoute } from 'next'

const PUBLIC_ROUTES = [
  '/',
  '/30-days',
  '/assessment',
  '/assessment/results',
  '/coaches',
  '/coaches/apply',
  '/coaches/confirmation',
  '/creators',
  '/creators/privacy',
  '/customer-discovery',
  '/early-access',
  '/founding-athletes',
  '/founding-athletes/confirmation',
  '/partners',
  '/partners/apply',
  '/partners/confirmation',
  '/privacy',
  '/terms',
  '/verify',
  '/welcome',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  const lastModified = new Date()

  return PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
}
