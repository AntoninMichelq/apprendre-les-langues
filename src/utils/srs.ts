import type { SrsCardState, SrsQuality } from '../types'

const DAY_MS = 86_400_000
const RELEARN_MS = 10 * 60 * 1000

export function createInitialCard(id: string, now: number = Date.now()): SrsCardState {
  return {
    id,
    interval: 0,
    repetition: 0,
    easeFactor: 2.5,
    dueDate: now,
    lapses: 0,
  }
}

export function isDue(state: SrsCardState | undefined, now: number = Date.now()): boolean {
  if (!state) return true
  return state.dueDate <= now
}

export function reviewCard(
  state: SrsCardState,
  quality: SrsQuality,
  now: number = Date.now()
): SrsCardState {
  let { interval, repetition, easeFactor, lapses } = state

  if (quality === 1) {
    // Lapse: reset repetitions, show again in 10 min
    repetition = 0
    interval = 0
    lapses += 1
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)))
    return {
      id: state.id,
      interval,
      repetition,
      easeFactor,
      dueDate: now + RELEARN_MS,
      lapses,
      lastReviewed: now,
    }
  }

  // Map UI 2,3,4 -> SM-2 q = 3,4,5
  const q = quality === 2 ? 3 : quality === 3 ? 4 : 5

  if (repetition === 0) {
    interval = quality === 2 ? 1 : quality === 3 ? 1 : 4
  } else if (repetition === 1) {
    interval = quality === 2 ? 3 : quality === 3 ? 6 : 8
  } else {
    const multiplier = quality === 2 ? 0.85 : quality === 3 ? 1.0 : 1.3
    interval = Math.max(1, Math.round(interval * easeFactor * multiplier))
  }

  repetition += 1
  const deltaEf = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)
  easeFactor = Math.max(1.3, Number((easeFactor + deltaEf).toFixed(2)))

  return {
    id: state.id,
    interval,
    repetition,
    easeFactor,
    dueDate: now + interval * DAY_MS,
    lapses,
    lastReviewed: now,
  }
}

export function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return '10 min'
  if (intervalDays === 1) return '1 j'
  if (intervalDays < 30) return `${intervalDays} j`
  const months = Math.round(intervalDays / 30)
  return `${months} mois`
}

export function previewIntervals(
  state: SrsCardState,
  now: number = Date.now()
): Record<SrsQuality, string> {
  return {
    1: formatIntervalLabel(reviewCard(state, 1, now).interval),
    2: formatIntervalLabel(reviewCard(state, 2, now).interval),
    3: formatIntervalLabel(reviewCard(state, 3, now).interval),
    4: formatIntervalLabel(reviewCard(state, 4, now).interval),
  }
}

export function getSrsStats(cards: Record<string, SrsCardState>, now: number = Date.now()) {
  const list = Object.values(cards)
  const dueCount = list.filter((c) => c.dueDate <= now).length
  const matureCount = list.filter((c) => c.interval >= 21).length
  const learningCount = list.filter((c) => c.interval > 0 && c.interval < 21).length
  return {
    total: list.length,
    dueCount,
    matureCount,
    learningCount,
  }
}
