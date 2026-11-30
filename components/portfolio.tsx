import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from 'lucide-react'
import { aboutContent, contactDetails, processSteps, projects, services, technologies, type Project } from '@/lib/site-data'
import { Nav } from '@/components/nav'

export { Nav }

export function Footer() {
  return <footer className="border-t border-white/10 py-10"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between lg:px-8"><div><p className="font-mono font-bold text-foreground">Peter Okemwa<span className="text-primary">.</span></p><p className="mt-2 max-w-xs">Building useful digital experiences for businesses and organizations.</p></div><div className="flex gap-5"><Link href="/about" className="hover:text-foreground">About</Link><Link href="/projects" className="hover:text-foreground">Projects</Link><Link href="/contact" className="hover:text-foreground">Contact</Link></div><p>&copy; {new Date().getFullYear()} Peter Okemwa</p></div></footer>
}

function Heading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return <div className="mb-12 max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p><h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">{title}</h2>{body && <p className="mt-5 text-pretty leading-7 text-muted-foreground">{body}</p>}</div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="rounded-[2rem] border border-blue-200/70 bg-card p-5 shadow-[0_20px_50px_rgba(37,99,235,0.08)]">
    <div className="overflow-hidden rounded-[1.4rem] border border-primary/15 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-transparent">
      <div className="flex items-center gap-1.5 border-b border-primary/10 bg-white/70 px-4 py-2.5 dark:bg-slate-950/60">
        <span className="size-2 rounded-full bg-red-400" />
        <span className="size-2 rounded-full bg-amber-400" />
        <span className="size-2 rounded-full bg-emerald-400" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-slate-200/70 px-2 py-1 font-mono text-[9px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">{project.liveUrl ?? project.imageLabel}</span>
      </div>
      {project.imageSrc ? <Image src={project.imageSrc} alt={`${project.name} website screenshot`} width={1280} height={900} className="h-56 w-full object-cover object-top" /> : <div className="flex h-56 items-center justify-center p-6 text-center"><span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{project.imageLabel}</span></div>}
    </div>
    <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{project.type}</p>
    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-foreground">{project.name}</h2>
    <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
    <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200">{technology}</span>)}</div>
    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">{project.features.map((feature) => <li key={feature} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{feature}</li>)}</ul>
    <div className="mt-7 flex flex-wrap items-center gap-4"><Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">View Project <ArrowRight size={15} /></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-foreground">Live Demo <ArrowUpRight size={15} /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-foreground">GitHub</a>}</div>
  </article>
}

export function HomePage() {
  return <><Nav /><main>
    <section className="relative overflow-hidden"><div className="mx-auto max-w-6xl px-5 pb-24 pt-16 lg:px-8 lg:pb-28 lg:pt-20"><div className="hero-shell rounded-[2.25rem] px-5 py-6 md:px-8 md:py-8 lg:p-10"><div className="relative grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="relative z-10"><Link href="/quote" className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"><span className="size-1.5 rounded-full bg-primary" />Available for selected projects</Link><h1 className="max-w-3xl text-balance text-[clamp(3rem,7vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.07em] text-foreground">I design and build digital experiences that help businesses grow.</h1><p className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground md:text-lg">I&apos;m Peter Okemwa, a full-stack web developer creating modern websites and web applications that solve real business problems.</p><div className="mt-5 flex flex-wrap gap-2">{technologies.map((technology) => <span key={technology} className="rounded-full border border-primary/15 bg-white/60 px-3 py-1.5 text-xs font-medium text-foreground dark:bg-slate-900/50">{technology}</span>)}</div><div className="mt-9 flex flex-wrap gap-3"><Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_18px_35px_rgba(59,130,246,0.32)]">View My Work <ArrowUpRight size={17} /></Link><Link href="/quote" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-foreground">Request a Quote <ArrowUpRight size={17} /></Link></div><div className="hero-metric mt-6 flex w-full max-w-[430px] items-center gap-4 rounded-2xl p-3 shadow-[0_16px_40px_rgba(37,99,235,0.08)] backdrop-blur-sm"><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-primary"><span>Current focus</span><span>72%</span></div><div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#dfeaff] dark:bg-[#1a2949]"><div className="h-full w-[72%] rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400" /></div><div className="mt-2 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300"><span>Product strategy</span><span>Brand growth</span></div></div><div className="rounded-xl border border-primary/20 bg-primary/10 px-3 py-2 text-right"><div className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary">Live</div><div className="mt-1 font-semibold text-foreground">Web</div></div></div></div>
      <div className="flex flex-col items-center justify-center">
        <div className="hero-photo-frame relative w-full max-w-[440px] rounded-[2rem] border border-primary/20 p-3 shadow-[0_30px_80px_rgba(37,99,235,0.18)]"><div className="overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-900"><Image src="/placeholder-user.jpg" alt="Peter Okemwa portrait" width={720} height={920} className="h-[420px] w-full object-cover object-[center_top]" priority /></div></div>
        <div className="hero-panel mt-6 w-full max-w-[430px] p-4 shadow-[0_26px_60px_rgba(15,23,42,0.35)]">
          <div className="mb-4 flex items-center gap-2 px-1"><span className="size-2.5 rounded-full bg-[#f87171]" /><span className="size-2.5 rounded-full bg-[#fbbf24]" /><span className="size-2.5 rounded-full bg-[#4ade80]" /></div>
          <div className="font-mono text-[11px] leading-7 text-slate-100 md:text-[12px]">
            <div><span className="text-[#c4b5fd]">const</span> <span className="text-[#7dd3fc]">solution</span> <span className="text-slate-300">=</span> <span className="text-slate-200">{`{`}</span></div>
            <div className="mt-1 pl-5"><div><span className="text-[#c4b5fd]">purpose</span><span className="text-slate-300">: </span><span className="text-[#86efac]">&quot;grow online&quot;</span><span className="text-slate-300">,</span></div><div><span className="text-[#c4b5fd]">stack</span><span className="text-slate-300">: </span><span className="text-slate-200">[&quot;React&quot;, &quot;Next.js&quot;]</span><span className="text-slate-300">,</span></div><div><span className="text-[#c4b5fd]">detail</span><span className="text-slate-300">: </span><span className="text-[#86efac]">&quot;intentional&quot;</span></div></div>
            <div className="text-slate-200">{`}`}</div>
          </div>
          <div className="mt-5 flex items-center gap-3"><div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#0b1220]"><div className="h-full w-[68%] rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400" /></div><span className="font-mono text-[8px] uppercase tracking-[0.24em] text-[#b9c8ff]">Active</span></div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.26em] text-[#dfe7ff]">building better digital experiences_</p>
        </div>
      </div>
    </div></div></div></section>
    <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><Heading eyebrow="Selected work" title="Projects built with purpose." body="A focused collection of websites and digital experiences." /><div className="grid gap-7 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div><Link href="/projects" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">Explore all projects <ArrowRight size={16} /></Link></section>
    <section id="process" className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><Heading eyebrow="How I work" title="A clear process from idea to launch." /><div className="grid gap-5 md:grid-cols-3">{processSteps.map(([title, description], index) => <div key={title} className="rounded-[1.6rem] border border-border bg-card p-6"><span className="font-mono text-sm text-primary">0{index + 1}</span><h3 className="mt-5 text-xl font-semibold text-foreground">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p></div>)}</div></section>
    <section className="mx-auto max-w-6xl px-5 pb-24 lg:px-8"><div className="rounded-[2rem] border border-primary/20 bg-primary/10 p-8 md:p-12"><p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Let&apos;s work together</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">Have a business problem worth solving?</h2><Link href="/quote" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground">Request a Quote <ArrowUpRight size={17} /></Link></div></section>
  </main><Footer /></>
}

export function ProjectsPage() {
  return <><Nav /><main className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><Heading eyebrow="Selected work" title="Projects built with purpose." body="These are projects and project foundations for which information is currently available. Missing screenshots or outcomes are labelled rather than assumed." /><div className="grid gap-7 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></main><Footer /></>
}

export function ServicesPage() {
  return <><Nav /><main className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><Heading eyebrow="Services" title="Digital work shaped around your goals." body="Choose a focused service or combine them into a complete web solution." /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map((service, index) => <article key={service.title} className="rounded-[1.6rem] border border-border bg-card p-6"><span className="font-mono text-sm text-primary">0{index + 1}</span><h2 className="mt-5 text-xl font-semibold text-foreground">{service.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p><ul className="mt-5 space-y-2 text-sm text-muted-foreground">{service.features.map((feature) => <li key={feature} className="flex gap-2"><Check className="size-4 text-primary" />{feature}</li>)}</ul><Link href="/quote" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Discuss this service <ArrowRight size={15} /></Link></article>)}</div></main><Footer /></>
}

export function AboutPage() {
  return <><Nav /><main className="mx-auto max-w-4xl px-5 py-20 lg:px-8"><Heading eyebrow="About Peter" title="Technology should make useful things easier." /><div className="space-y-6 text-lg leading-8 text-muted-foreground"><p>{aboutContent.intro}</p><p>{aboutContent.background}</p><p>{aboutContent.approach}</p></div><section className="mt-14 rounded-[1.6rem] border border-border bg-card p-7"><h2 className="text-2xl font-semibold text-foreground">Technologies and tools</h2><div className="mt-5 flex flex-wrap gap-2">{aboutContent.tools.map((tool) => <span key={tool} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-2 text-sm text-foreground">{tool}</span>)}</div></section></main><Footer /></>
}

export function ContactPage() {
  const options = [{ label: 'Email', value: contactDetails.email, href: `mailto:${contactDetails.email}`, icon: Mail }, { label: 'WhatsApp', value: contactDetails.whatsapp, href: `https://wa.me/${contactDetails.whatsapp.replace(/\D/g, '')}`, icon: Phone }]
  return <><Nav /><main className="mx-auto max-w-4xl px-5 py-20 lg:px-8"><Heading eyebrow="Contact" title="Let&apos;s build something useful." body="Share what you are working on and I&apos;ll review the best next step." /><div className="grid gap-4 sm:grid-cols-2">{options.map(({ label, value, href, icon: Icon }) => <a key={label} href={href} className="rounded-[1.4rem] border border-border bg-card p-6 transition-colors hover:border-primary"><Icon className="text-primary" /><p className="mt-5 text-sm text-muted-foreground">{label}</p><p className="mt-1 font-medium text-foreground">{value}</p></a>)}</div><div className="mt-4 grid gap-4 sm:grid-cols-2">{contactDetails.linkedin && <a href={contactDetails.linkedin} target="_blank" rel="noreferrer" className="rounded-[1.4rem] border border-border bg-card p-6 font-medium text-foreground">LinkedIn <ArrowUpRight className="ml-2 inline size-4 text-primary" /></a>}{contactDetails.github && <a href={contactDetails.github} target="_blank" rel="noreferrer" className="rounded-[1.4rem] border border-border bg-card p-6 font-medium text-foreground">GitHub <ArrowUpRight className="ml-2 inline size-4 text-primary" /></a>}</div><Link href="/quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground">Request a Quote <ArrowRight size={17} /></Link></main><Footer /></>
}
