import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Footer } from '@/components/portfolio'
import { Nav } from '@/components/nav'
import { projects } from '@/lib/site-data'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return <><Nav /><main className="mx-auto max-w-4xl px-5 py-20 lg:px-8"><Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} /> All projects</Link><p className="mt-20 font-mono text-xs uppercase tracking-[0.25em] text-primary">{project.type}</p><h1 className="mt-5 text-balance text-5xl font-semibold tracking-tight text-foreground md:text-7xl">{project.name}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{project.description}</p><div className="mt-12 grid gap-5 md:grid-cols-2"><section className="rounded-2xl border border-border bg-card p-6"><h2 className="font-semibold text-foreground">Main features</h2><ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">{project.features.map((feature) => <li key={feature} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" />{feature}</li>)}</ul></section><section className="rounded-2xl border border-border bg-card p-6"><h2 className="font-semibold text-foreground">Technologies</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{project.technologies.join(' · ')}</p><p className="mt-6 text-sm text-muted-foreground">Project screenshot: not available yet.</p></section></div><div className="mt-10 flex flex-wrap gap-4">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground">Live Demo <ArrowUpRight size={16} /></a>}<Link href="/quote" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Start a similar project <ArrowUpRight size={17} /></Link></div></main><Footer /></>
}
