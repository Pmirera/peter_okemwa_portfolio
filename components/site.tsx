'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type ComponentType, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Code2, Database, Globe2, Layout, Mail, MapPin, Menu, Phone, X, Zap } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" className={className ?? 'h-4 w-4'}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className ?? 'h-4 w-4'}>
      <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.3 9.99h3.28v8.78H5.3V9.99Zm5.08 0h3.15v1.2h.04c.44-.84 1.52-1.72 3.13-1.72 3.35 0 3.97 2.2 3.97 5.06v4.24h-3.28v-3.97c0-1.02-.02-2.32-1.42-2.32-1.42 0-1.64 1.1-1.64 2.24v4.05H10.38V9.99Z" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className ?? 'h-4 w-4'}>
      <path d="M18.9 2h3.5l-7.7 8.8L22.7 22h-6.9l-5.4-7.8L4.4 22H.9l8.2-9.4L1.3 2h7.1l4.9 7.2L18.9 2Zm-1.2 18h1.9L7.5 3.8H5.5L17.7 20Z" />
    </svg>
  )
}

type IconComponent = ComponentType<{ className?: string }>

const services = [
  ['Website Development', 'Modern, responsive websites designed around your business goals.', Globe2],
  ['Full Stack Applications', 'Complete web applications with frontend, backend and database integration.', Code2],
  ['Business Websites', 'Professional digital homes for businesses, organizations and startups.', Layout],
  ['E-Commerce Development', 'Online stores with thoughtful shopping experiences and scalable architecture.', Zap],
  ['Maintenance & Support', 'Updates, bug fixes, improvements and ongoing technical support.', Database],
  ['UI Development', 'Clean, accessible interfaces built from designs or business requirements.', Layout],
] as const

const projects = [
  { title: 'Business Website', type: 'Websites', description: 'A clear, conversion-focused web presence for a growing local business.', tags: ['Next.js', 'Tailwind CSS'], tone: 'from-blue-500/30 via-indigo-500/10 to-transparent', liveUrl: 'https://peter-okemwa.vercel.app' },
 // { title: 'Wildlife Conservation Platform', type: 'Web Applications', description: 'A structured platform concept for sharing conservation stories and resources.', tags: ['React', 'Node.js'], tone: 'from-emerald-500/25 via-teal-500/10 to-transparent', liveUrl: '' },
  // { title: 'E-Commerce Website', type: 'E-Commerce', description: 'A storefront foundation with product discovery, cart flows and responsive UI.', tags: ['TypeScript', 'PostgreSQL'], tone: 'from-orange-500/25 via-amber-500/10 to-transparent', liveUrl: '' },
  { title: 'Organization Website', type: 'Websites', description: 'An approachable, content-led website for a community organization.', tags: ['Next.js', 'CMS-ready'], tone: 'from-purple-500/25 via-fuchsia-500/10 to-transparent', liveUrl: 'https://rootsandroutes.africa' },
]

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['About', '/about'], ['Resume', '/resume'], ['Services', '/services'], ['Projects', '/projects'], ['Process', '/#process'], ['Contact', '/contact']]
  return <><header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
      <Link href="/" className="font-mono text-sm font-bold tracking-tight text-foreground">PO<span className="text-primary">.</span></Link>
      <nav className="hidden items-center gap-5 md:flex">{links.map(([label, href]) => <Link key={label} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</Link>)}<Link href="/quote" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Request a Quote</Link><ThemeToggle/></nav>
      <div className="flex items-center gap-2 md:hidden"><ThemeToggle/><button className="rounded-lg p-2 text-muted-foreground" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div>
    </div>
    {open && <nav className="border-t border-white/10 px-5 py-4 md:hidden">{[...links, ['Request a Quote', '/quote']].map(([label, href]) => <Link onClick={() => setOpen(false)} key={label} href={href} className={label === 'Request a Quote' ? 'mt-2 block rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground' : 'block py-3 text-sm text-muted-foreground'}>{label}</Link>)}</nav>}
  </header></>
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) { return <div className="mb-12 max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p><h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">{title}</h2>{body && <p className="mt-5 text-pretty leading-7 text-muted-foreground">{body}</p>}</div> }

function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`scroll-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function KeywordTransition() {
  return <span className="keyword-transition" aria-live="polite"><span className="keyword-transition__word">online stores</span><span className="keyword-transition__line" aria-hidden="true" /></span>
}

function ProjectVisual({ tone }: { tone: string }) {
  return <div className={`relative overflow-hidden rounded-[1.5rem] border border-blue-200/70 bg-gradient-to-br ${tone} p-3 shadow-[0_20px_45px_rgba(37,99,235,0.12)]`}>
    <div className="overflow-hidden rounded-[1.1rem] border border-slate-200/70 bg-white/90 shadow-xl">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-[#f87171]" />
        <span className="size-2.5 rounded-full bg-[#fbbf24]" />
        <span className="size-2.5 rounded-full bg-[#4ade80]" />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-20 rounded-full bg-slate-900/80" />
          <div className="h-2.5 w-12 rounded-full bg-blue-500/70" />
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-200" />
        <div className="h-2.5 w-4/5 rounded-full bg-slate-200" />
        <div className="grid grid-cols-[1.5fr_0.9fr] gap-3 pt-2">
          <div className="space-y-2 rounded-xl bg-slate-100 p-3">
            <div className="h-8 w-2/3 rounded bg-blue-500/20" />
            <div className="h-2.5 w-full rounded bg-slate-300" />
            <div className="h-2.5 w-3/4 rounded bg-slate-300" />
          </div>
          <div className="rounded-xl bg-blue-500/10 p-3">
            <div className="h-9 rounded-lg bg-blue-500/20" />
            <div className="mt-2 h-2.5 w-2/3 rounded bg-blue-300/80" />
            <div className="mt-2 h-2.5 w-1/2 rounded bg-blue-300/80" />
          </div>
        </div>
      </div>
    </div>
  </div>
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return <footer className="border-t border-white/10 py-10"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between lg:px-8"><div><p className="font-mono font-bold text-foreground">Peter Okemwa<span className="text-primary">.</span></p><p className="mt-2 max-w-xs">Building useful digital experiences for businesses and organizations.</p></div><div className="flex gap-5"><Link href="/about" className="hover:text-foreground">About</Link><Link href="/projects" className="hover:text-foreground">Projects</Link><Link href="/contact" className="hover:text-foreground">Contact</Link></div><p>&copy; {currentYear} Peter Okemwa</p></div></footer>
}

export function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 pb-24 pt-16 lg:px-8 lg:pb-28 lg:pt-20">
            <div className="hero-shell rounded-[2.25rem] px-5 py-6 md:px-8 md:py-8 lg:p-10">
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="relative z-10">
                  <ScrollReveal>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                      <span className="size-1.5 rounded-full bg-primary" /> Available for selected projects
                    </div>
                  </ScrollReveal>

                  <ScrollReveal className="max-w-4xl" delay={80}>
                    <h1 className="text-balance text-[clamp(3.2rem,8vw,6.2rem)] font-semibold leading-[0.82] tracking-[-0.07em] text-foreground">
                      <span className="block">I design and build</span>
                      <span className="mt-2 block">
                        <KeywordTransition />
                      </span>
                      <span className="mt-2 block">that help brands grow.</span>
                    </h1>
                  </ScrollReveal>

                  <ScrollReveal delay={140}>
                    <p className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground md:text-lg">
                      I&apos;m Peter Okemwa, a full stack web developer focused on creating high-converting websites and digital products that feel premium, clear, and easy to trust.
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={200}>
                    <div className="mt-9 flex flex-wrap gap-3">
                      <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_18px_35px_rgba(59,130,246,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_rgba(59,130,246,0.45)]">
                        View My Work <ArrowUpRight size={17} />
                      </Link>
                      <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/5">
                        Download Resume
                      </a>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={240}>
                    <div className="mt-8 flex max-w-lg items-center gap-4 rounded-2xl border border-primary/15 bg-white/60 p-3 shadow-[0_16px_40px_rgba(37,99,235,0.08)] backdrop-blur-sm dark:bg-slate-900/50">
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.24em] text-primary">
                          <span>Current focus</span>
                          <span>72%</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[#dfeaff] dark:bg-[#1a2949]">
                          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400" />
                        </div>
                        <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-300">
                          <span>Product strategy</span>
                          <span>Brand growth</span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-primary/20 bg-primary/10 px-3 py-2 text-right">
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Live</div>
                        <div className="mt-1 font-semibold text-foreground">Web</div>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                <div className="relative flex flex-col items-center justify-center">
                  <ScrollReveal delay={120}>
                    <div className="hero-photo-frame relative w-full max-w-[440px] rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-white to-sky-100 p-3 shadow-[0_30px_80px_rgba(37,99,235,0.18)] dark:from-primary/10 dark:via-slate-900 dark:to-slate-900">
                      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-900">
                        <Image
                          src="/placeholder-user.jpg"
                          alt="Peter Okemwa portrait"
                          width={720}
                          height={920}
                          className="h-[420px] w-full object-cover object-[center_18%] grayscale-0 contrast-100 dark:contrast-[1.08]"
                          priority
                        />
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={180}>
                    <div className="hero-panel mt-6 w-full max-w-[430px] rounded-[1.6rem] p-4 shadow-[0_26px_60px_rgba(15,23,42,0.35)]">
                      <div className="mb-4 flex items-center gap-2 px-1">
                        <span className="size-2.5 rounded-full bg-[#f87171]" />
                        <span className="size-2.5 rounded-full bg-[#fbbf24]" />
                        <span className="size-2.5 rounded-full bg-[#4ade80]" />
                      </div>

                      <div className="font-mono text-[12px] leading-7 text-slate-100 md:text-[13px]">
                        <div className="flex items-center gap-2">
                          <span className="text-[#c4b5fd]">const</span>
                          <span className="text-[#7dd3fc]">solution</span>
                          <span className="text-slate-300">=</span>
                          <span className="text-slate-200">{`{`}</span>
                        </div>

                        <div className="mt-1 pl-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[#c4b5fd]">purpose</span>
                            <span className="text-slate-300">:</span>
                            <span className="text-[#86efac]">&quot;grow online&quot;</span>
                            <span className="text-slate-300">,</span>
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <span className="text-[#c4b5fd]">stack</span>
                            <span className="text-slate-300">:</span>
                            <span className="text-slate-200">[&quot;React&quot;, &quot;Next.js&quot;]</span>
                            <span className="text-slate-300">,</span>
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <span className="text-[#c4b5fd]">detail</span>
                            <span className="text-slate-300">:</span>
                            <span className="text-[#86efac]">&quot;intentional&quot;</span>
                          </div>
                        </div>

                        <div className="mt-1 text-slate-200">{`}`}</div>
                      </div>

                      <div className="mt-5 flex items-center gap-3">
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#0b1220]">
                          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400" />
                        </div>
                        <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-[#b9c8ff]">ACTIVE</span>
                      </div>

                      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.26em] text-[#dfe7ff]">
                        building better digital experiences_
                      </p>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="How I work"
            title="Clear process, thoughtful execution."
            body="From understanding the business goal to shipping the final experience, every project is shaped around clarity, usability, and momentum."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {services.map(([title, description, Icon], index) => (
              <ScrollReveal key={title} delay={index * 60}>
                <div className="rounded-[1.6rem] border border-border bg-card p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
                  <div className="mb-5 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{description}</p>
                  <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-primary">
                    <span>Step {index + 1}</span>
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}export function QuotePage() { const [sent, setSent] = useState(false); return <><Nav/><main className="mx-auto max-w-3xl px-5 py-20 lg:px-8"><SectionHeading eyebrow="Start a project" title="Request a quote" body="Share a few details about your project. This form is ready to connect to an API when you are ready."/>{sent ? <div className="rounded-2xl border border-primary/30 bg-primary/10 p-8"><Check className="text-primary"/><h2 className="mt-5 text-2xl font-semibold text-foreground">Thanks â€” your request is ready.</h2><p className="mt-3 leading-7 text-muted-foreground">I&apos;ll review the details and get back to you. For now, this is a frontend-only submission.</p><button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-primary">Send another request</button></div> : <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="grid gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 md:p-8">{[['Full Name','text'],['Email Address','email'],['Phone Number','tel'],['Business / Organization','text'],['Website URL (optional)','url']].map(([label,type]) => <label key={label} className="grid gap-2 text-sm text-muted-foreground">{label}<input required={!label.includes('optional')} type={type} className="rounded-xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none ring-primary/50 focus:ring-2" /></label>)}<label className="grid gap-2 text-sm text-muted-foreground">Service Required<select className="rounded-xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none ring-primary/50 focus:ring-2">{['Website Development','Web Application','E-Commerce','UI Development','Website Maintenance','Other'].map(x => <option key={x}>{x}</option>)}</select></label><label className="grid gap-2 text-sm text-muted-foreground">Estimated Budget<select className="rounded-xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none ring-primary/50 focus:ring-2">{['Under KES 20,000','KES 20,000 â€“ 50,000','KES 50,000 â€“ 100,000','KES 100,000 â€“ 250,000','KES 250,000+','Not sure yet'].map(x => <option key={x}>{x}</option>)}</select></label><label className="grid gap-2 text-sm text-muted-foreground md:col-span-2">Project Description<textarea required rows={5} className="rounded-xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none ring-primary/50 focus:ring-2" placeholder="What would you like to build?"/></label><button className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground md:col-span-2">Submit Quote Request</button></form>}</main><Footer/></> }

export function AboutPage() {
  const contacts: Array<{ label: string; value: string; href: string; icon: IconComponent }> = [
    { label: 'EMAIL', value: 'mirerapeter764@gmail.com', href: 'mailto:mirerapeter764@gmail.com', icon: Mail },
    { label: 'PHONE', value: '+254 713 990 730', href: 'tel:+254713990730', icon: Phone },
    { label: 'LOCATION', value: 'Thika, Kenya', href: '#', icon: MapPin },
  ]

  const socials: Array<{ label: string; href: string; icon: IconComponent }> = [
    { label: 'Instagram', href: 'https://www.instagram.com/peter_mirera', icon: InstagramIcon },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/peter-okemwa/', icon: LinkedInIcon },
    { label: 'X', href: 'https://x.com/mirera_peter', icon: XIcon },
  ]

  const strengths = [
    'Problem-solving',
    'Technical adaptability',
    'Clear communication',
    'Teamwork',
    'Attention to detail',
    'Accountability',
    'Time management',
    'Professionalism',
    'Fast learning',
    'Organization',
  ]

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
          <aside className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_60px_rgba(15,23,42,0.12)] transition-colors dark:shadow-[0_28px_60px_rgba(15,23,42,0.34)]">
            <div className="mx-auto mb-6 h-[220px] w-[170px] overflow-hidden rounded-[1.4rem] border border-primary/25 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-1.5">
              <div className="h-full w-full overflow-hidden rounded-[1rem] bg-muted/30">
                <Image
                  src="/placeholder-user.jpg"
                  alt="Okemwa Peter Mirera"
                  width={720}
                  height={920}
                  className="h-full w-full scale-[1.06] object-cover object-[center_20%]"
                  priority
                />
              </div>
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-foreground">Okemwa Peter Mirera</h2>

            <div className="mt-4 space-y-1 text-sm text-muted-foreground">
              <p>Full-Stack Web Developer</p>
              <p>Information Technology Professional</p>
            </div>

            <div className="mt-8 space-y-4">
              {contacts.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="rounded-2xl border border-border bg-muted/30 p-3 transition-colors hover:border-primary/20 hover:bg-primary/5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-primary shadow-sm">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 text-sm text-foreground/90">
                        <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                        {item.href === '#' ? (
                          <p className="leading-6 text-foreground/90">{item.value}</p>
                        ) : (
                          <a href={item.href} className="block whitespace-pre-line leading-6 text-foreground/90 transition-colors hover:text-foreground">
                            {item.value}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Socials</p>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </aside>

          <section className="pt-2">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
              <h1 className="text-4xl font-semibold tracking-[-0.05em] text-foreground md:text-5xl">About Me</h1>
            </div>

            <div className="max-w-3xl space-y-5 text-base leading-8 text-muted-foreground md:text-lg">
              <p>
                I am an Information Technology professional and full-stack web developer with a Bachelor of Science in
                Information Technology from Mount Kenya University, supported by prior Diploma and Certificate training in IT.
                My experience includes industrial attachments in the National Treasury and Economic Planning and the Ministry of Interior,
                alongside practical web-development work using modern frontend and backend technologies.
              </p>
              <p>
                I build responsive web applications with attention to design, usability, performance, and maintainability.
                My background combines IT support, troubleshooting, database work, and software development with clear communication,
                teamwork, and a strong focus on delivering reliable digital solutions for real business needs.
              </p>
            </div>

            <div className="mt-10">
              <h2 className="mb-6 text-3xl font-semibold tracking-[-0.04em] text-foreground">What I&apos;m Doing</h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[1.4rem] border border-border bg-card p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
                  <div className="mb-4 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path d="M4 18V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11" />
                      <path d="M8 18V9h8v9" />
                      <path d="M8 12h8" />
                      <path d="M9 5V3m6 2V3" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-foreground">ICT &amp; Technical Support</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">
                    Providing end-user support, troubleshooting hardware and software issues, and maintaining reliable IT systems.
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-border bg-card p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
                  <div className="mb-4 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path d="M8 7h8a2 2 0 0 1 2 2v7H6V9a2 2 0 0 1 2-2Z" />
                      <path d="M9 11h6" />
                      <path d="M9 15h3" />
                      <path d="M4 19h16" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-foreground">Software &amp; Web Development</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">
                    Designing and developing responsive websites and applications using modern web technologies.
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-border bg-card p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
                  <div className="mb-4 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <rect x="3" y="6" width="18" height="12" rx="2" />
                      <path d="M7 10h10M7 14h6" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-foreground">System Analysis &amp; Administration</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">
                    Analyzing business requirements, managing systems, and ensuring performance, security, and scalability.
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-border bg-card p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
                  <div className="mb-4 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path d="M7 9a5 5 0 0 1 10 0v6a5 5 0 0 1-10 0V9Z" />
                      <path d="M12 3v4m0 14v4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-foreground">Networking &amp; Hardware Maintenance</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">
                    Configuring networks, maintaining IT infrastructure, and repairing computer hardware and peripherals.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Strengths</h2>
              <div className="flex flex-wrap gap-3">
                {strengths.map((strength) => (
                  <span key={strength} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-2 text-sm font-medium text-foreground">
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function ResumePage() {
  const education = [
    {
      title: 'Bachelor of Science in Information Technology',
      school: 'Mount Kenya University',
      period: '2023 – 2026',
      result: 'Second Class Honors, Lower Division',
    },
    {
      title: 'Diploma in Information Technology',
      school: 'Mount Kenya University',
      period: '2021 – 2023',
      result: 'Credit I',
    },
    {
      title: 'Certificate in Information Technology',
      school: 'Mount Kenya University',
      period: '2018 – 2019',
      result: 'Credit II',
    },
    {
      title: 'Kenya Certificate of Secondary Education',
      school: 'Nyakoiba Secondary School',
      period: '2014 – 2017',
      result: '',
    },
  ]

  const certifications = [
    {
      title: 'Data Analytics Certification',
      institution: 'Faith Tech Mwangaza Trust Foundation',
      period: 'May 2026 – August 2026',
    },
  ]

  const experience = [
    {
      title: 'Industrial Attachment — Information Technology',
      company: 'National Treasury and Economic Planning',
      period: 'Sep 2025 – Nov 2025',
      description: 'Applied practical IT support and systems knowledge in a professional government ICT setting, strengthening problem-solving, documentation, collaboration and technical handling.',
    },
    {
      title: 'Industrial Attachment — Information Technology',
      company: 'Ministry of Interior & National Administration, Harambee House',
      period: 'Jan 2023 – Mar 2023',
      description: 'Supported day-to-day technology operations and user support tasks with a focus on troubleshooting, organization, and efficient service delivery.',
    },
    {
      title: 'Industrial Attachment — Information Technology',
      company: 'Ministry of Interior & National Administration, Harambee House',
      period: 'Jan 2020 – Mar 2020',
      description: 'Built foundational workplace IT experience through practical training in computer use, systems support and operational procedures.',
    },
    {
      title: 'Stock-Taking Assignments',
      company: 'Kenya Vehicle Manufacturers (K.V.M.)',
      period: 'Dec 2019; Apr 2021; Dec 2021; Dec 2022',
      description: 'Completed structured inventory and stock records work with strong attention to detail, accuracy and compliance under time-sensitive conditions.',
    },
  ]

  const strengths = [
    'Problem-solving',
    'Technical adaptability',
    'Clear communication',
    'Teamwork',
    'Attention to detail',
    'Accountability',
    'Time management',
    'Professionalism',
    'Fast learning',
    'Organization',
  ]

  const stack = {
    Frontend: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Tailwind CSS', 'Next.js', 'React', 'Responsive Design'],
    Backend: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'Prisma', 'Supabase'],
    Database: ['MySQL', 'MongoDB', 'Supabase', 'SQL'],
    Tools: ['Git', 'GitHub', 'npm/pnpm', 'Figma', 'Postman'],
  }

  const leadership = [
    'Communication Secretary — Riverside SDA Church Thika | 2023 – 2026',
    'Ambassadors Leader — Riverside SDA Church Thika | 2023',
    'Youth Ministry Leader — Riverside SDA Church Thika | 2022',
    'Ambassadors Leader — Riverside SDA Church Thika | 2021',
  ]

  const references = [
    'Muchiri Nyaga — Lecturer, Mount Kenya University — 0721 896 013',
    'James Karuri — ICT Officer, Ministry of Interior & National Administration — 0712 180 950',
    'Jackson Makewa — ICT Manager, Ministry of Interior & National Administration — 0722 306 183',
    'Simon Odum — ICT Officer, National Treasury and Economic Planning — 0704 001 001',
  ]

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_28px_80px_rgba(15,23,42,0.16)] transition-colors dark:shadow-[0_28px_80px_rgba(15,23,42,0.38)]">
          <div className="border-b border-border bg-gradient-to-r from-primary/15 via-primary/5 to-transparent px-5 py-8 md:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">Portfolio resume</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-foreground md:text-5xl">Okemwa Peter Mirera</h1>
                <p className="mt-3 text-base text-muted-foreground md:text-lg">Full-Stack Web Developer | Information Technology Professional</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_16px_32px_rgba(59,130,246,0.28)] transition-transform hover:-translate-y-0.5">Download PDF</a>
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary">Contact me</Link>
              </div>
            </div>
          </div>

          <div className="grid gap-8 p-5 md:p-8 xl:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="rounded-[1.6rem] border border-border bg-muted/30 p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
              <div className="mx-auto mb-6 h-[230px] w-[180px] overflow-hidden rounded-[1.5rem] border border-primary/20 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-1.5">
                <div className="h-full w-full overflow-hidden rounded-[1.2rem] bg-muted/30">
                  <Image
                    src="/placeholder-user.jpg"
                    alt="Peter Okemwa portrait"
                    width={720}
                    height={920}
                    className="h-full w-full scale-[1.05] object-cover object-[center_18%]"
                    priority
                  />
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Location</p>
                  <p className="text-foreground">Thika, Kenya</p>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Phone</p>
                  <a href="tel:+254713990730" className="text-foreground hover:text-primary">+254 713 990 730</a>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Email</p>
                  <a href="mailto:mirerapeter764@gmail.com" className="break-all text-foreground hover:text-primary">mirerapeter764@gmail.com</a>
                </div>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Socials</p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: 'Instagram', href: 'https://www.instagram.com/peter_mirera', icon: InstagramIcon },
                    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/peter-okemwa/', icon: LinkedInIcon },
                    { label: 'X', href: 'https://x.com/mirera_peter', icon: XIcon },
                  ].map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </aside>

            <section className="space-y-8">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">Profile</p>
                </div>
                <p className="max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
                  Information Technology professional and full-stack web developer with a Bachelor of Science in Information Technology from Mount Kenya University, supported by prior Diploma and Certificate training in IT. My work combines practical ICT support, frontend and backend development, database handling, and a strong focus on delivering polished, reliable digital experiences for real-world needs.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[1.4rem] border border-border bg-background p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Core focus</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-foreground">Web development</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">Building responsive, user-friendly websites and digital products that balance performance, clarity, and conversion goals.</p>
                </div>

                <div className="rounded-[1.4rem] border border-border bg-background p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Support background</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-foreground">IT systems</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">Strong foundation in troubleshooting, technical support, system maintenance, and dependable digital operations.</p>
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Technical strengths</h2>
                <div className="flex flex-wrap gap-2.5">
                  {strengths.map((strength) => (
                    <span key={strength} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-2 text-sm font-medium text-foreground">
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Education</h2>
                <div className="space-y-4">
                  {education.map((item) => (
                    <div key={`${item.title}-${item.period}`} className="rounded-[1.2rem] border border-border bg-background p-4">
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
                        </div>
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{item.period}</span>
                      </div>
                      {item.result ? <p className="mt-3 text-sm text-primary">{item.result}</p> : null}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Professional Certifications</h2>
                <div className="space-y-4">
                  {certifications.map((item) => (
                    <div key={`${item.title}-${item.period}`} className="rounded-[1.2rem] border border-border bg-background p-4">
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                        </div>
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{item.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Professional Experience</h2>
                <div className="space-y-5">
                  {experience.map((item) => (
                    <div key={`${item.title}-${item.period}`} className="rounded-[1.3rem] border border-border bg-background p-5">
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                          <p className="mt-1 text-sm text-primary">{item.company}</p>
                        </div>
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{item.period}</span>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Technical stack</h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {Object.entries(stack).map(([group, items]) => (
                    <div key={group} className="rounded-[1.2rem] border border-border bg-background p-4">
                      <h3 className="mb-3 text-base font-semibold text-foreground">{group}</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">Leadership & communication</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {leadership.map((item) => (
                    <li key={item} className="flex gap-3 rounded-[1rem] border border-border bg-background p-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">References</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {references.map((item) => (
                    <li key={item} className="flex gap-3 rounded-[1rem] border border-border bg-background p-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function ProjectsPage() {
  return <><Nav/><main className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><section className="mb-14 max-w-3xl"><p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-primary">Selected work</p><h1 className="text-balance text-4xl font-semibold tracking-[-0.05em] text-foreground md:text-6xl">Projects built with purpose.</h1><p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">A focused collection of websites and digital experiences built to help businesses present themselves clearly, attract the right audience, and grow with confidence.</p></section><section className="grid gap-7 md:grid-cols-2">{projects.map(project => <article key={project.title} className="group rounded-[2rem] border border-blue-200/70 bg-card p-5 shadow-[0_20px_50px_rgba(37,99,235,0.08)]"><div className="flex items-center justify-between gap-3"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{project.type}</span>{project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-foreground">View live <ArrowUpRight size={15}/></a> : <span className="text-sm text-muted-foreground">Coming soon</span>}</div><h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">{project.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700">{tag}</span>)}</div></article>)}</section></main><Footer/></> }

export function SimplePage({ title, eyebrow, body }: { title: string; eyebrow: string; body: string }) { return <ProjectsPage /> }

export { projects, ProjectVisual }
