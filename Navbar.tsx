'use client'
import Link from 'next/link'
import { useState } from 'react'

export function Navbar(){
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-pearl/70 backdrop-blur border-b border-latte">
      <div className="container-prose flex items-center justify-between h-16">
        <Link href="/" className="font-heading text-xl tracking-wide">REHSA</Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/properties">Properties</Link>
          <Link href="/plans">Plans</Link>
          <Link href="/map">Map</Link>
          <Link href="/kyc">KYC</Link>
          <Link href="/lister/login">Lister</Link>
          <Link href="/admin/login">Admin</Link>
          <Link href="/contact" className="btn-primary rounded-full">Contact</Link>
        </nav>
        <button className="md:hidden px-3 py-2" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-latte bg-pearl">
          <nav className="container-prose py-4 flex flex-col gap-3">
            <Link href="/properties" onClick={() => setOpen(false)}>Properties</Link>
            <Link href="/plans" onClick={() => setOpen(false)}>Plans</Link>
            <Link href="/map" onClick={() => setOpen(false)}>Map</Link>
            <Link href="/kyc" onClick={() => setOpen(false)}>KYC</Link>
            <Link href="/lister/login" onClick={() => setOpen(false)}>Lister</Link>
            <Link href="/admin/login" onClick={() => setOpen(false)}>Admin</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-fit rounded-full">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
