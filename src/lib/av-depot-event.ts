export const eventPath = '/events/av-depot-2027'
export const eventStarts = '2026-12-17T18:00:00+01:00'
export const eventRegistrationUrl: string | null = 'https://forms.gle/ic9PRyyJP7pqC9LD7'
export const eventTitle = 'AV-Depot 2027'
export const eventImage = '/assets/berlin-spree.png'
export const eventUrl = `https://expatrum.com${eventPath}`
export const eventDescription = 'Discover AV-Depot 2027 and the new generation of retirement savings in Germany. Join Expatrum × HORBACH for a free online workshop on 17 December 2026.'
export const registrationLanguages = ['en', 'de', 'ar'] as const
export type EventLanguage = typeof registrationLanguages[number]

export function eventDate(lang: EventLanguage) {
  return new Intl.DateTimeFormat({ en: 'en-GB', de: 'de-DE', ar: 'ar-DE' }[lang], {
    timeZone: 'Europe/Berlin', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', calendar: 'gregory',
  }).format(new Date(eventStarts))
}
