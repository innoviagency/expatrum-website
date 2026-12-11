import type { Metadata } from 'next'
import { eventDescription, eventImage, eventStarts, eventTitle, eventUrl } from '@/lib/av-depot-event'
import Workshop from './Workshop'

const title = 'AV-Depot 2027 Germany | Retirement Savings Workshop – Expatrum'
const image = { url: `https://expatrum.com${eventImage}`, width: 1672, height: 941, alt: 'Berlin skyline along the Spree at golden hour' }

export const metadata: Metadata = {
  title,
  description: eventDescription,
  alternates: { canonical: eventUrl },
  keywords: ['AV-Depot 2027', 'Retirement savings Germany', 'Altersvorsorge Germany', 'Retirement planning for expats', 'Government-subsidized retirement savings', 'Investing in Germany', 'Financial planning Germany'],
  openGraph: { type: 'website', siteName: 'Expatrum', title, description: eventDescription, url: eventUrl, images: [image] },
  twitter: { card: 'summary_large_image', title, description: eventDescription, images: [image.url] },
}

export default function WorkshopPage() {
  const structured = {
    '@context': 'https://schema.org', '@type': 'EducationEvent', name: `${eventTitle} – Expatrum × HORBACH`,
    description: eventDescription, startDate: eventStarts, url: eventUrl, image: image.url,
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'VirtualLocation', url: eventUrl },
    organizer: { '@type': 'Organization', name: 'Expatrum', url: 'https://expatrum.com' },
    isAccessibleForFree: true,
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
    <Workshop />
  </>
}
