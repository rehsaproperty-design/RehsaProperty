import Image from 'next/image'
import Link from 'next/link'

type Props = {
  slug: string
  title: string
  price: number
  currency?: string
  area: number
  areaUnit: string
  bedrooms?: number | null
  bathrooms?: number | null
  imageUrl?: string
  purpose: 'SALE' | 'RENT'
}

export function PropertyCard(p: Props){
  return (
    <Link href={`/properties/${p.slug}`} className="block overflow-hidden rounded-lg border border-latte bg-white hover:shadow-md transition">
      <div className="relative aspect-[4/3] bg-latte">
        {p.imageUrl ? <Image src={p.imageUrl} alt={p.title} fill className="object-cover" /> : null}
        <div className="absolute left-3 top-3 badge bg-pearl/80 backdrop-blur">{p.purpose === 'SALE' ? 'For Sale' : 'For Rent'}</div>
        <div className="absolute right-3 top-3 badge bg-pearl/80 backdrop-blur">Verified</div>
      </div>
      <div className="p-4 space-y-1">
        <h3 className="font-heading text-lg">{p.title}</h3>
        <div className="text-forest font-medium">{(p.currency ?? 'PKR')} {p.price.toLocaleString()}</div>
        <div className="text-sm text-charcoal/70">{p.area} {p.areaUnit}{' '}•{' '}{p.bedrooms ?? '-'} bed • {p.bathrooms ?? '-'} bath</div>
      </div>
    </Link>
  )
}
