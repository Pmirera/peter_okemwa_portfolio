import Link from 'next/link'
import { SimplePage } from '@/components/site'
export const metadata = { title: 'Contact' }
export default function Page() { return <><SimplePage eyebrow="Contact" title="Let’s build something useful" body="Based in Kenya and available for selected projects. Use the quote form to share what you are working on, or reach out directly at hello@peterokemwa.dev." /><div className="mx-auto -mt-12 max-w-6xl px-5 pb-20 lg:px-8"><Link href="/quote" className="rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground">Request a Quote</Link></div></> }
