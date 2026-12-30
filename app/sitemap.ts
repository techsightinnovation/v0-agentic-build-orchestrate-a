import type { MetadataRoute } from 'next'
import { SERVICES } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.techsightinnovation.com'
  return [
    { url: base, lastModified: new Date(), priority: 1 },
    ...SERVICES.map((s) => ({ url: `${base}/${s.slug}`, lastModified: new Date(), priority: 0.9 })),
    { url: `${base}/case-studies`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.8 },
  ]
}
