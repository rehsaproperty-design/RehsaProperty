import Link from 'next/link'
export function Footer(){
  return (
    <footer className="border-t border-latte mt-16 bg-pearl">
      <div className="container-prose py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-heading text-lg">Rehsa Property Consultants</div>
          <p className="mt-2 text-sm max-w-sm">Mission-driven real estate with legal safeguards, integrity, and transparency.</p>
        </div>
        <div>
          <div className="font-heading text-sm mb-2">Company</div>
          <ul className="space-y-1 text-sm">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-heading text-sm mb-2">Contact</div>
          <ul className="space-y-1 text-sm">
            <li><a href="mailto:info@rehsa.pk">info@rehsa.pk</a></li>
            <li><a href="https://wa.me/923000000000" target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li>Karachi, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="text-xs text-center py-4 border-t border-latte">© {new Date().getFullYear()} Rehsa Property Consultants. All rights reserved.</div>
    </footer>
  )
}
