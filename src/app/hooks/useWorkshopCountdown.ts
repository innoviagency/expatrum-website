import { useSyncExternalStore } from 'react'
import { eventStarts } from '@/lib/av-depot-event'

const deadline = Date.parse(eventStarts)
const listeners = new Set<() => void>()
let interval: ReturnType<typeof setInterval> | undefined
let remaining = 0

function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  for (const listener of listeners) listener()
  if (remaining === 0) stop()
}

function stop() {
  if (interval !== undefined) clearInterval(interval)
  interval = undefined
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (interval === undefined) {
    tick()
    if (remaining > 0) interval = setInterval(tick, 1000)
  }
  return () => {
    listeners.delete(listener)
    if (!listeners.size) stop()
  }
}

export function useWorkshopCountdown() {
  return useSyncExternalStore(subscribe, () => remaining, () => undefined)
}

export function useWorkshopStartPassed() {
  return useSyncExternalStore(subscribe, () => remaining === 0, () => false)
}
