import { ArrowUpRight } from 'lucide-react'
import { eventRegistrationUrl, type EventLanguage } from '@/lib/av-depot-event'
import { workshopCopy } from '@/lib/av-depot-copy'

const pending = {
  en: 'The external registration link is not available yet.',
  de: 'Der externe Anmeldelink ist noch nicht verfügbar.',
  ar: 'رابط التسجيل الخارجي غير متاح بعد.',
}

export default function Registration({ lang, expired }: { lang: EventLanguage; expired: boolean }) {
  const c = workshopCopy[lang]
  return (
    <div className="min-w-0 rounded-3xl bg-white p-6 text-event-navy shadow-xl sm:p-9">
      <h3 className="mb-3 text-xl font-extrabold">{c.labels[6]}</h3>
      {expired || !eventRegistrationUrl ? (
        <p className="rounded-xl bg-slate-100 p-3 text-sm font-semibold text-slate-800">{expired ? c.started : pending[lang]}</p>
      ) : (
        <a href={eventRegistrationUrl} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-event-mint px-4 py-3 text-center text-sm font-extrabold uppercase text-event-navy hover:bg-[#54f5d6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
          {c.submit}<ArrowUpRight className="shrink-0 rtl:-scale-x-100" size={16} aria-hidden />
        </a>
      )}
    </div>
  )
}
