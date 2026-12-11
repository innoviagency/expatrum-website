import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { eventImage } from '@/lib/av-depot-event'
import './styles.css'
import SiteShell from './SiteShell'

const title = 'Expatrum | Financial Planning for Expats in Germany'
const description = 'Financial guidance for expats in Germany. Explore investing, retirement planning, insurance and financial education in English, German and Arabic.'

export const metadata: Metadata = {
  metadataBase: new URL('https://expatrum.com'),
  title,
  description,
  robots: { index: false },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' } },
  openGraph: { type: 'website', siteName: 'Expatrum', title, description, images: [eventImage] },
  twitter: { card: 'summary_large_image', title, description, images: [eventImage] },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-950 antialiased">
        <div id="root" tabIndex={-1}>
          <SiteShell>{children}</SiteShell>
        </div>
      </body>
    </html>
  )
}
