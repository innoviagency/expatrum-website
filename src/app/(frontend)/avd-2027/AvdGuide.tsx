'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Calculator, CalendarDays, CircleHelp, TrendingUp } from 'lucide-react'
import { useLang } from '@/app/context/LanguageContext'
import { eventPath } from '@/lib/av-depot-event'

const faqUrl = 'https://smart-depot-plan.base44.app/#fragen'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007c6d]'
const controls = [
  { id: 'monthly', min: 0, max: 2000, step: 1 },
  { id: 'years', min: 1, max: 50, step: 1 },
  { id: 'rate', min: -20, max: 20, step: 0.1 },
] as const
const copy = {
  en: {
    tag: 'Retirement planning in Germany', headline: 'See what regular saving could build.',
    intro: 'Explore AV‑Depot 2027, try an illustrative savings scenario and find answers before making decisions about your retirement.',
    cta: 'Try the calculator', faq: 'Read the external FAQ (German)', info: 'About AV‑Depot 2027',
    infoText: 'AV‑Depot 2027 is a framework for investment-based retirement savings. Any state support depends on eligibility and the applicable rules. Investments can lose value.',
    calculator: 'Savings scenario', inputs: ['Monthly contribution (€)', 'Years of saving', 'Assumed annual return (%)'],
    total: 'Illustrative balance', paid: 'Your contributions', change: 'Investment gain or loss',
    invalid: 'Enter a value within the range shown.', note: 'The model groups monthly contributions into one deposit at the start of each year, as in the workbook. It excludes subsidies, fees, taxes and inflation. Results are illustrative, not a forecast or financial advice. Inputs are not saved or sent.',
    questions: 'Have questions about AV‑Depot?', questionText: 'Open the German-language questions and answers on Smart Depot Plan.',
    workshop: 'AV‑Depot 2027 workshop', workshopText: 'See the Expatrum × HORBACH agenda and event details.', workshopLink: 'View the workshop',
  },
  de: {
    tag: 'Altersvorsorge in Deutschland', headline: 'Was kann aus regelmäßigem Sparen werden?',
    intro: 'Lernen Sie das AV‑Depot 2027 kennen, berechnen Sie ein Sparbeispiel und klären Sie offene Fragen für Ihre Altersvorsorge.',
    cta: 'Rechner ausprobieren', faq: 'Externe FAQ auf Deutsch lesen', info: 'Über das AV‑Depot 2027',
    infoText: 'Das AV‑Depot 2027 ist ein Rahmen für kapitalmarktbasierte Altersvorsorge. Staatliche Förderung hängt von den Anspruchsvoraussetzungen und geltenden Regeln ab. Anlagen können an Wert verlieren.',
    calculator: 'Sparbeispiel', inputs: ['Monatlicher Beitrag (€)', 'Spardauer in Jahren', 'Angenommene Jahresrendite (%)'],
    total: 'Beispielhaftes Endkapital', paid: 'Ihre Einzahlungen', change: 'Anlagegewinn oder -verlust',
    invalid: 'Geben Sie einen Wert im angegebenen Bereich ein.', note: 'Wie in der Arbeitsmappe werden die Monatsbeiträge zu einer Einzahlung jeweils zu Jahresbeginn zusammengefasst. Förderung, Gebühren, Steuern und Inflation bleiben unberücksichtigt. Das Ergebnis ist ein Rechenbeispiel, keine Prognose oder Finanzberatung. Eingaben werden weder gespeichert noch übertragen.',
    questions: 'Fragen zum AV‑Depot?', questionText: 'Lesen Sie die deutschsprachigen Fragen und Antworten auf Smart Depot Plan.',
    workshop: 'Workshop zum AV‑Depot 2027', workshopText: 'Entdecken Sie das Programm und die Veranstaltungsdetails von Expatrum × HORBACH.', workshopLink: 'Zum Workshop',
  },
  ar: {
    tag: 'التخطيط للتقاعد في ألمانيا', headline: 'ماذا يمكن أن تحقق بالادخار المنتظم؟',
    intro: 'تعرّف على AV‑Depot 2027، وجرّب مثالاً توضيحياً للادخار، واطّلع على الإجابات قبل اتخاذ قرارات بشأن تقاعدك.',
    cta: 'جرّب الحاسبة', faq: 'اقرأ الأسئلة الشائعة الخارجية بالألمانية', info: 'نبذة عن AV‑Depot 2027',
    infoText: 'AV‑Depot 2027 إطار للادخار للتقاعد من خلال الاستثمار. يعتمد أي دعم حكومي على الأهلية والقواعد المعمول بها، وقد تنخفض قيمة الاستثمارات.',
    calculator: 'مثال للادخار', inputs: ['المساهمة الشهرية (€)', 'سنوات الادخار', 'العائد السنوي المفترض (%)'],
    total: 'الرصيد التوضيحي', paid: 'إجمالي مساهماتك', change: 'ربح الاستثمار أو خسارته',
    invalid: 'أدخل قيمة ضمن النطاق الموضح.', note: 'تجمع الحاسبة المساهمات الشهرية في دفعة واحدة في بداية كل سنة، كما في جدول البيانات. لا تشمل الدعم أو الرسوم أو الضرائب أو التضخم. النتائج توضيحية وليست توقعاً أو مشورة مالية. لا تُحفظ المدخلات ولا تُرسل.',
    questions: 'هل لديك أسئلة حول AV‑Depot؟', questionText: 'اطّلع على الأسئلة والأجوبة باللغة الألمانية على Smart Depot Plan.',
    workshop: 'ورشة AV‑Depot 2027', workshopText: 'اطّلع على محاور ورشة Expatrum × HORBACH وتفاصيلها.', workshopLink: 'عرض الورشة',
  },
}

export default function AvdGuide() {
  const { lang, isRTL } = useLang()
  const c = copy[lang]
  const [inputs, setInputs] = useState({ monthly: '150', years: '17', rate: '0' })
  const errors = controls.map(({ id, min, max, step }) => {
    const n = Number(inputs[id])
    return !inputs[id].trim() || !Number.isFinite(n) || n < min || n > max || Math.abs(n / step - Math.round(n / step)) > 1e-8
  })
  const [monthly, years, rate] = controls.map(({ id }) => Number(inputs[id]))
  const valid = !errors.includes(true)
  const annual = monthly * 12
  let balance = 0
  // Use annual deposits at the beginning of each year, as in the supplied workbook.
  if (valid) for (let year = 0; year < years; year++) balance = (balance + annual) * (1 + rate / 100)
  const paid = annual * years
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const euro = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8'
  const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-event-mint px-5 py-3 text-center text-sm font-extrabold text-event-navy hover:bg-[#7af7dc] ${focus}`

  return (
    <article lang={lang} dir={isRTL ? 'rtl' : 'ltr'} className="bg-[#f5f8fc] text-event-navy">
      <section className="overflow-hidden bg-event-navy pt-28 pb-14 text-white sm:pt-32 sm:pb-20">
        <div className={`${wrap} grid items-center gap-9 lg:grid-cols-[1.25fr_0.75fr]`}>
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-600 bg-[#123848] px-3 py-1.5 text-sm font-semibold text-event-mint"><TrendingUp size={16} aria-hidden />{c.tag}</p>
            <h1 className="text-5xl leading-tight font-extrabold tracking-tight sm:text-7xl"><bdi>AVD <span className="text-event-mint">2027</span></bdi></h1>
            <p className="mt-3 text-2xl font-bold sm:text-3xl">{c.headline}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-200">{c.intro}</p>
            <a href="#avd-calculator" className={`${primary} mt-6`}>{c.cta}<ArrowDown size={16} aria-hidden /></a>
          </div>
          <aside className="rounded-3xl border border-teal-600/70 bg-[#102e48] p-6 sm:p-8">
            <span className="mb-5 grid size-12 place-items-center rounded-xl bg-[#174a55] text-event-mint"><TrendingUp size={25} aria-hidden /></span>
            <h2 className="text-xl font-bold">{c.info}</h2>
            <p className="mt-3 leading-relaxed text-slate-200">{c.infoText}</p>
          </aside>
        </div>
      </section>
      <section id="avd-calculator" tabIndex={-1} aria-labelledby="avd-calculator-title" className={`${wrap} scroll-mt-20 py-12 sm:py-16 ${focus}`}>
        <h2 id="avd-calculator-title" className="mb-5 flex items-center gap-3 text-2xl font-extrabold sm:text-3xl"><Calculator size={25} className="shrink-0 text-teal-800" aria-hidden />{c.calculator}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <fieldset aria-labelledby="avd-calculator-title" aria-describedby="avd-method" className="grid min-w-0 gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            {controls.map(({ id, min, max, step }, i) => (
              <div key={id}>
                <label htmlFor={`avd-${id}`} className="text-sm font-bold">{c.inputs[i]}</label>
                <input id={`avd-${id}`} dir="ltr" type="number" min={min} max={max} step={step} value={inputs[id]}
                  onChange={(e) => setInputs({ ...inputs, [id]: e.target.value })}
                  aria-describedby={`avd-${id}-hint`} aria-invalid={errors[i]}
                  className={`mt-1.5 block min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3 text-base tabular-nums aria-invalid:border-red-700 ${focus}`} />
                <p id={`avd-${id}-hint`} className={`mt-1 text-sm ${errors[i] ? 'text-red-800' : 'text-slate-700'}`}>
                  {errors[i] && `${c.invalid} `}<bdi>{number.format(min)} – {number.format(max)}</bdi>
                </p>
              </div>
            ))}
          </fieldset>
          <div aria-live="polite" aria-atomic="true" className="flex min-w-0 flex-col justify-center rounded-3xl bg-[#e7f8f4] p-5 sm:p-7">
            <p className="text-sm font-bold text-teal-900">{c.total}</p>
            <p className="mt-1 mb-6 text-[clamp(1.8rem,5vw,3rem)] font-extrabold tabular-nums"><bdi>{valid ? euro.format(balance) : '—'}</bdi></p>
            <dl className="grid gap-3 border-t border-teal-300 pt-4 text-sm">
              {[[c.paid, paid], [c.change, balance - paid]].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                  <dt>{label}</dt><dd className="font-bold tabular-nums"><bdi>{valid ? euro.format(Number(value)) : '—'}</bdi></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p id="avd-method" className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-700">{c.note}</p>
      </section>
      <section aria-label={c.questions} className={`${wrap} grid gap-4 pb-14 sm:grid-cols-2 sm:pb-20`}>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <CircleHelp size={24} className="mb-3 text-teal-800" aria-hidden />
          <h2 className="text-lg font-extrabold">{c.questions}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{c.questionText}</p>
          <a href={faqUrl} hrefLang="de" className={`mt-2 inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-teal-800 underline underline-offset-4 ${focus}`}>{c.faq}<ArrowUpRight size={16} className="shrink-0 rtl:-scale-x-100" aria-hidden /></a>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <CalendarDays size={24} className="mb-3 text-teal-800" aria-hidden />
          <h2 className="text-lg font-extrabold">{c.workshop}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{c.workshopText}</p>
          <Link href={eventPath} className={`mt-2 inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-teal-800 underline underline-offset-4 ${focus}`}>{c.workshopLink}<ArrowUpRight size={16} className="shrink-0 rtl:-scale-x-100" aria-hidden /></Link>
        </div>
      </section>
    </article>
  )
}
