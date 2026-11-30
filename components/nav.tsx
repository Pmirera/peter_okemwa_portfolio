'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'

export function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['About', '/about'], ['Resume', '/resume'], ['Services', '/services'], ['Projects', '/projects'], ['Process', '/#process'], ['Contact', '/contact']] as const
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
      <Link href="/" className="font-mono text-sm font-bold tracking-tight text-foreground">PO<span className="text-primary">.</span></Link>
      <nav className="hidden items-center gap-5 md:flex">{links.map(([label, href]) => <Link key={label} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</Link>)}<Link href="/quote" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Request a Quote</Link><ThemeToggle /></nav>
      <div className="flex items-center gap-2 md:hidden"><ThemeToggle /><button type="button" className="rounded-lg p-2 text-muted-foreground" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={22} /> : <Menu size={22} />}</button></div>
    </div>
    {open && <nav className="border-t border-white/10 px-5 py-4 md:hidden">{[...links, ['Request a Quote', '/quote'] as const].map(([label, href]) => <Link onClick={() => setOpen(false)} key={label} href={href} className={label === 'Request a Quote' ? 'mt-2 block rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground' : 'block py-3 text-sm text-muted-foreground'}>{label}</Link>)}</nav>}
  </header>
}
