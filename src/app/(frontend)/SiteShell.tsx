'use client'

import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ContactForm } from '../components/ContactForm'
import { StickyCTA } from '../components/StickyCTA'
import MotionOrchestrator from '../components/MotionOrchestrator'
import { LanguageProvider } from '../context/LanguageContext'
import WorkshopTimerStrip from '../components/WorkshopTimerStrip'
import { eventPath } from '@/lib/av-depot-event'

export default function SiteShell({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState(false)
  const pathname = usePathname()
  const onEventPage = pathname === eventPath
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Header onOpenContact={() => setContact(true)} />
        <WorkshopTimerStrip onEventPage={onEventPage} />
        {/* Pages already reserve space for the fixed header; add only the strip's height. */}
        <main className="-mt-16 flex-1">
          <div key={pathname} className="exp-page-enter">{children}</div>
        </main>
        <MotionOrchestrator />
        <Footer />
        {!onEventPage && <StickyCTA onOpenContact={() => setContact(true)} />}
        <ContactForm isOpen={contact} onClose={() => setContact(false)} />
      </div>
    </LanguageProvider>
  )
}
