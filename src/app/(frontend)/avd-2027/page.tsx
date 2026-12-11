import type { Metadata } from 'next'
import AvdGuide from './AvdGuide'

export const metadata: Metadata = {
  title: 'AVD 2027 | Retirement savings calculator – Expatrum',
  description: 'Explore Germany’s AV-Depot 2027 with an illustrative retirement savings calculator, an FAQ resource and the Expatrum workshop.',
}

export default function AvdPage() {
  return <AvdGuide />
}
