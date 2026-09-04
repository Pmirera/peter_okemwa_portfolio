import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  title: { default: 'Peter Okemwa | Full Stack Web Developer', template: '%s | Peter Okemwa' },
  description: 'Peter Okemwa is a Full Stack Web Developer in Kenya building modern, responsive websites and web applications for businesses and organizations.',
  metadataBase: new URL('https://peter-okemwa.vercel.app'),
  openGraph: { title: 'Peter Okemwa | Full Stack Web Developer', description: 'Modern websites and web applications for businesses and organizations.', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Peter Okemwa | Full Stack Web Developer', description: 'Modern websites and web applications for businesses and organizations.' },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = { colorScheme: 'light dark', themeColor: '#f7f8fc' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className="bg-background"><body className="antialiased"><ThemeProvider>{children}</ThemeProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
