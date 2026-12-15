import type { CefrLevel, StudyLanguage, TargetLevel } from '../types'

export interface TargetLevelOption {
  value: TargetLevel
  shortLabel: string
  label: string
  description: string
}

export const TARGET_LEVEL_OPTIONS: TargetLevelOption[] = [
  {
    value: 'B1',
    shortLabel: 'B1',
    label: 'B1',
    description: 'Autonomie (intermédiaire)',
  },
  {
    value: 'B2',
    shortLabel: 'B2',
    label: 'B2',
    description: 'Maîtrise avancée',
  },
  {
    value: 'B1_B2',
    shortLabel: 'B1 & B2',
    label: 'Les deux (B1 et B2)',
    description: 'Parcours complet B1 puis B2',
  },
]

/** Normalizes any stored or user-supplied target cap to 'B1', 'B2', or 'B1_B2'. */
export function normalizeTargetLevel(value: unknown): TargetLevel {
  if (value === 'B1' || value === 'B2' || value === 'B1_B2') {
    return value
  }
  return 'B2'
}

export function formatTargetGoal(target: TargetLevel): string {
  if (target === 'B1') return 'B1'
  if (target === 'B2') return 'B2'
  return 'B1 et B2'
}

export function formatTargetGoalShort(target: TargetLevel): string {
  if (target === 'B1') return 'B1'
  if (target === 'B2') return 'B2'
  return 'B1 & B2'
}

export function formatTargetGoalWithArticle(target: TargetLevel): string {
  if (target === 'B1') return 'au niveau B1'
  if (target === 'B2') return 'au niveau B2'
  return 'aux niveaux B1 et B2'
}

export function formatTargetGoalToward(target: TargetLevel): string {
  if (target === 'B1') return 'vers B1'
  if (target === 'B2') return 'vers B2'
  return 'vers B1 et B2'
}

const EXAM_LABELS: Record<StudyLanguage, Record<TargetLevel, string>> = {
  ja: { B1: 'JLPT N3', B2: 'JLPT N2', B1_B2: 'JLPT N3 & N2' },
  es: { B1: 'DELE B1', B2: 'DELE B2', B1_B2: 'DELE B1 & B2' },
  ko: { B1: 'TOPIK II (Niv. 3)', B2: 'TOPIK II (Niv. 4)', B1_B2: 'TOPIK II (Niv. 3 & 4)' },
  ru: { B1: 'ТРКИ-1 (B1)', B2: 'ТРКИ-2 (B2)', B1_B2: 'ТРКИ-1 & 2' },
  zh: { B1: 'HSK 4 (B1)', B2: 'HSK 5 (B2)', B1_B2: 'HSK 4 & 5' },
}

export function formatExamForTarget(lang: StudyLanguage, target: TargetLevel): string {
  return EXAM_LABELS[lang][normalizeTargetLevel(target)]
}

export function isLevelTargeted(level: CefrLevel, target: TargetLevel): boolean {
  return target === 'B1_B2' ? level === 'B1' || level === 'B2' : level === target
}

export function isLevelOptionalForTarget(level: CefrLevel, target: TargetLevel): boolean {
  return target === 'B1' && level === 'B2'
}
