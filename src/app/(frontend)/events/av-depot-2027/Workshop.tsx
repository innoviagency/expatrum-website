'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, ChevronDown, CircleHelp, Clock3, Euro, Globe2, Info, Landmark, LockKeyhole, PiggyBank, Target, TrendingUp, Video, Wallet } from 'lucide-react'
import { useLang } from '../../../context/LanguageContext'
import { workshopCopy } from '@/lib/av-depot-copy'
import { eventDate, eventImage, eventStarts } from '@/lib/av-depot-event'
import { useWorkshopStartPassed } from '@/app/hooks/useWorkshopCountdown'
import Registration from './Registration'

const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12'
const pad = 'py-16 sm:py-24'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008575]'
const primary = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-event-mint px-5 py-3 text-center text-sm font-extrabold uppercase text-event-navy hover:bg-[#57f6d6] ${focus}`
const card = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_18px_rgba(11,31,58,0.045)]'
const badge = 'text-sm font-bold tracking-[0.13em] uppercase'
const heading = 'text-[clamp(1.9rem,4vw,3rem)] leading-[1.13] font-extrabold tracking-tight'
const dot = 'size-2 rounded-full bg-event-mint'

function SectionHeading({ label, title, dark = false }: { label: string; title: string; dark?: boolean }) {
  return <header className="mb-8 max-w-3xl">
    <p className={`${badge} mb-3 ${dark ? 'text-event-mint' : 'text-teal-800'}`}>{label}</p>
    <h2 className={heading}>{title}</h2>
  </header>
}

export default function Workshop() {
  const { lang, isRTL } = useLang()
  const c = workshopCopy[lang]
  const [imageError, setImageError] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const started = useWorkshopStartPassed()
  const date = eventDate(lang)
  const number = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false })
  const DirectionArrow = isRTL ? ArrowLeft : ArrowRight

  const details = [
    { Icon: CalendarDays, value: <time dateTime={eventStarts}>{date}</time> },
    { Icon: Clock3, value: c.time },
    { Icon: Video, value: c.online },
  ]

  return (
    <article lang={lang} dir={isRTL ? 'rtl' : 'ltr'} className="bg-white text-event-navy">
      <section className="bg-[#0b1f3a] text-white">
        <div className={`${wrap} pb-12 pt-24 sm:pt-28 lg:pb-14`}>
          <Link href="/events" className={`mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-200 hover:text-event-mint ${focus}`}>
            {isRTL ? <ArrowRight size={17} aria-hidden /> : <ArrowLeft size={17} aria-hidden />}{c.back}
          </Link>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div className="min-w-0">
              <p className={`${badge} inline-flex items-center gap-2 rounded-full border border-teal-400/35 bg-[#123b49] px-4 py-2 text-event-mint`}><span className={dot} />{c.badge}</p>
              <h1 dir="ltr" className="mt-5 text-start text-[clamp(2.65rem,6vw,5.35rem)] leading-[0.98] font-extrabold tracking-[-0.065em] rtl:text-right">AV-DEPOT <span className="text-event-mint">2027</span></h1>
              <p className="mt-4 max-w-xl text-[clamp(1.35rem,2.7vw,2.25rem)] leading-tight font-bold">{c.subtitle}</p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-200">{c.lead}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#registration" className={primary}>{c.register}<DirectionArrow size={17} aria-hidden /></a>
                <a href="#topics" className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-slate-400 px-5 py-3 text-center text-sm font-bold uppercase text-white hover:border-event-mint hover:text-event-mint ${focus}`}>{c.explore}<ArrowDown size={17} aria-hidden /></a>
              </div>
            </div>
            <div className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl border border-white/20 bg-[#143650] sm:min-h-96">
              {!imageError && <Image src={eventImage} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" preload onError={() => setImageError(true)} />}
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#061426] from-8% via-[#061426]/70 via-32% to-transparent" />
              <div className="relative p-5 sm:p-7">
                <bdi className="mb-4 inline-block rounded-lg border border-white/25 bg-[#0b1f3a] px-3 py-2 text-sm font-bold tracking-wide text-white">Expatrum × HORBACH</bdi>
                <ul className="grid gap-2 border-t border-white/35 pt-4 text-sm font-semibold text-white sm:grid-cols-2">
                  {details.map(({ Icon, value }, i) => <li key={i} className="flex items-center gap-2.5"><Icon size={16} className="shrink-0 text-event-mint" aria-hidden />{value}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={pad}>
        <div className={`${wrap} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14`}>
          <div><SectionHeading label={c.labels[0]} title={c.headings[0]} />
            {c.intro.map((text) => <p key={text} className="mb-4 leading-relaxed text-slate-700 last:mb-0">{text}</p>)}
          </div>
          <div className="rounded-3xl border border-teal-200 bg-[#effbf8] p-5 sm:p-7">
            <ol className="grid gap-3 sm:grid-cols-2">
              {c.diagram.map((text, i) => {
                const Icon = [Wallet, Landmark, TrendingUp, PiggyBank][i]
                return <li key={text} className={`flex min-w-0 items-center gap-3 rounded-xl border border-teal-100 p-4 ${i === 3 ? 'bg-event-navy text-white' : 'bg-white'}`}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${i === 3 ? 'bg-event-mint text-event-navy' : 'bg-teal-50 text-teal-800'}`}><Icon size={19} aria-hidden /></span>
                  <span className="text-sm font-bold">{text}</span>
                </li>
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${pad} bg-[#f3f7fc]`}>
        <div className={wrap}>
          <SectionHeading label={c.labels[1]} title={c.headings[1]} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map(([title, desc], i) => {
              const Icon = [BookOpen, Euro, TrendingUp, Target][i]
              return <div key={title} className={card}>
                <Icon className="mb-4 text-teal-800" size={25} aria-hidden />
                <h3 className="font-extrabold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{desc}</p>
              </div>
            })}
          </div>
          <aside className="mt-5 flex items-start gap-3 rounded-2xl border border-teal-200 bg-[#e4fbf4] p-5 text-sm leading-relaxed text-[#134b49]"><Info className="mt-0.5 shrink-0" size={19} aria-hidden /><p>{c.support}</p></aside>
        </div>
      </section>

      <section id="topics" tabIndex={-1} className={`${pad} scroll-mt-20 bg-event-navy text-white ${focus}`}>
        <div className={`${wrap} grid gap-x-12 lg:grid-cols-[0.75fr_1.25fr]`}>
          <SectionHeading label={c.labels[2]} title={c.headings[2]} dark />
          <ol className="grid gap-3">
            {c.agenda.map(([title, desc], i) => <li key={title} className="flex items-start gap-4 rounded-2xl border border-[#37536c] bg-[#122e4b] p-4 sm:p-5">
              <bdi className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#17494f] text-sm font-extrabold text-event-mint">{number.format(i + 1)}</bdi>
              <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-200">{desc}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className={pad}>
        <div className={`${wrap} grid gap-x-12 lg:grid-cols-[0.75fr_1.25fr]`}>
          <div><SectionHeading label={c.labels[3]} title={c.headings[3]} /><p className="mb-7 max-w-md leading-relaxed text-slate-700">{c.notice}</p></div>
          <ol className="space-y-0">
            {c.flow.map(([title, desc], i) => <li key={title} className="relative flex items-start gap-4 pb-6 last:pb-0">
              {i < c.flow.length - 1 && <span aria-hidden className="absolute start-[19px] top-10 h-[calc(100%-2.5rem)] w-px bg-teal-200" />}
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-teal-200 bg-teal-50 text-sm font-extrabold text-teal-900">{number.format(i + 1)}</span>
              <div className="pt-1"><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-700">{desc}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className={`${pad} bg-[#f3f7fc]`}>
        <div className={wrap}>
          <SectionHeading label={c.labels[4]} title={c.headings[4]} />
          <p className="mb-6 max-w-3xl leading-relaxed text-slate-700">{c.welcome}</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.audience.map((text) => <li key={text} className={`${card} flex items-center gap-3 text-sm font-bold`}><Check size={19} className="shrink-0 text-teal-800" aria-hidden />{text}</li>)}
          </ul>
        </div>
      </section>

      <section className={pad}>
        <div className={wrap}>
          <SectionHeading label={c.labels[5]} title={c.headings[5]} />
          <div className="grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="mb-4 inline-flex min-h-12 items-center rounded-lg bg-event-navy px-3 text-white">
                {logoError ? 'Expatrum' : <Image src="/assets/expatrum-logo.svg" alt="Expatrum" width={127} height={32} onError={() => setLogoError(true)} />}
              </h3><p className="leading-relaxed text-slate-700">{c.expatrum}</p>
            </div>
            <div className={card}>
              <h3 className="mb-4 flex min-h-12 items-center text-xl font-bold"><bdi>HORBACH</bdi></h3>
              <p className="leading-relaxed text-slate-700">{c.horbach}</p>
            </div>
          </div>
          <blockquote className="mt-6 flex items-center gap-3 rounded-2xl bg-[#e4fbf4] p-5 font-semibold text-teal-950"><Globe2 size={21} className="shrink-0" aria-hidden />{c.together}</blockquote>
        </div>
      </section>

      <section id="registration" tabIndex={-1} className={`${pad} scroll-mt-20 bg-event-navy text-white ${focus}`}>
        <div className={`${wrap} grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14`}>
          <div>
            <SectionHeading label={c.labels[6]} title={c.headings[6]} dark />
            <p className="mb-6 leading-relaxed text-slate-200">{c.invite}</p>
            <ul className="grid gap-4 rounded-2xl border border-[#37536c] bg-[#122e4b] px-5 py-6 text-sm font-semibold">
              {[...details, { Icon: LockKeyhole, value: c.free }].map(({ Icon, value }, i) => <li key={i} className="flex items-center gap-3"><Icon className="shrink-0 text-event-mint" size={19} aria-hidden />{value}</li>)}
            </ul>
          </div>
          <Registration lang={lang} expired={started} />
        </div>
      </section>

      <section className={`${pad} bg-[#f3f7fc]`}>
        <div className={`${wrap} grid gap-x-12 lg:grid-cols-[0.75fr_1.25fr]`}>
          <SectionHeading label={c.labels[7]} title={c.headings[7]} />
          <div className="grid gap-3">
            {c.faq.map(([question, answer]) => <details key={question} name="av-depot-faq" className="group rounded-xl border border-slate-200 bg-white">
              <summary className={`flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden ${focus}`}>
                <CircleHelp className="shrink-0 text-teal-800" size={18} aria-hidden /><span className="flex-1">{question}</span><ChevronDown className="shrink-0 group-open:rotate-180" size={18} aria-hidden />
              </summary>
              <p className="px-4 pb-4 ps-11 text-sm leading-relaxed text-slate-700">{answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section className={`${pad} border-b border-[#2a4e65] bg-[#0b1f3a] text-center text-white`}>
        <div className={wrap}>
          <p className={`${badge} mb-4 text-event-mint`}><bdi>Expatrum × HORBACH</bdi></p>
          <h2 className={heading}>{c.headings[8]}</h2>
          <p className="mt-4 text-base text-slate-200">{c.final}</p>
          <a href="#registration" className={`${primary} mt-6`}>{c.register}<DirectionArrow size={17} aria-hidden /></a>
        </div>
      </section>
    </article>
  )
}
