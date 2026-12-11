import Link from 'next/link'
import { Clock3 } from 'lucide-react'
import { useLang } from '@/app/context/LanguageContext'
import { useWorkshopCountdown } from '@/app/hooks/useWorkshopCountdown'
import { workshopCopy } from '@/lib/av-depot-copy'
import { eventDate, eventPath, eventStarts, eventTitle } from '@/lib/av-depot-event'

const units = [
  { length: 86400, modulus: Infinity },
  { length: 3600, modulus: 24 },
  { length: 60, modulus: 60 },
  { length: 1, modulus: 60 },
]

export default function WorkshopTimerStrip({ onEventPage }: { onEventPage: boolean }) {
  const { lang, isRTL } = useLang()
  const c = workshopCopy[lang]
  const remaining = useWorkshopCountdown()
  const passed = remaining === 0
  const format = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false })
  const label = passed ? c.started : c.countdown

  return (
    <aside aria-label={eventTitle} dir={isRTL ? 'rtl' : 'ltr'} className="relative z-10 mt-16 border-t border-slate-200 bg-white text-[#0d2844]">
      <div className="mx-auto flex min-h-14 w-full max-w-7xl flex-col items-stretch justify-center gap-x-10 px-5 min-[640px]:flex-row min-[640px]:items-center sm:px-8 lg:px-10">
        <div id="workshop-timer-label" className="flex min-h-11 items-center gap-2.5 text-sm font-semibold">
          <span className="relative flex size-2.5 shrink-0" aria-hidden="true"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" /><span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" /></span><Clock3 size={17} className="shrink-0 text-emerald-700" aria-hidden />
          <span className="flex flex-wrap items-baseline gap-x-2">
            {!onEventPage && <Link href={eventPath} className="inline-flex min-h-11 items-center rounded-sm text-emerald-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-mint"><bdi>{eventTitle}</bdi></Link>}
            <span role={passed ? 'status' : undefined}>{label}</span>
          </span>
        </div>
        {!passed && (
          <div role="timer" aria-labelledby="workshop-timer-label" aria-live="off" className="w-full pb-2 sm:max-w-xs sm:py-1.5">
            <dl className="grid grid-cols-4">
              {units.map(({ length, modulus }, i) => (
                <div key={length} className="flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 not-first:border-s not-first:border-slate-300">
                  <dt className="order-2 text-center text-xs leading-tight text-slate-600">{c.units[i]}</dt>
                  <dd className="text-2xl leading-none font-extrabold text-emerald-700 tabular-nums">{remaining === undefined ? '–' : format.format(Math.floor(remaining / length) % modulus)}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <time className="sr-only" dateTime={eventStarts}>{eventDate(lang)} · {c.time}</time>
      </div>
    </aside>
  )
}
