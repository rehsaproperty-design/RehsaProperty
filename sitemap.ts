import { prisma } from '@/lib/db'
import type { MetadataRoute } from 'next'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  const props = await prisma.property.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } })
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/properties`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    ...props.map(p => ({ url: `${base}/properties/${p.slug}`, lastModified: p.updatedAt }))
  ]
}
