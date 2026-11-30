import { Nav, Footer } from '@/components/portfolio'
import { QuoteForm } from '@/components/quote-form'
export const metadata = { title: 'Request a Quote', description: 'Share your project requirements with Peter Okemwa and request a quotation.' }
export default function Page() { return <><Nav /><main className="mx-auto max-w-3xl px-5 py-20 lg:px-8"><div className="mb-12 max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">Start a project</p><h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl">Request a quote.</h1><p className="mt-5 text-pretty leading-7 text-muted-foreground">Share a few details about your project. This form is ready to connect to a backend and database when you are ready.</p></div><QuoteForm /></main><Footer /></>
}
