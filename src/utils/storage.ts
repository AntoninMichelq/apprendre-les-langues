import type {
  AppSettings,
  UserAccount,
  UserProgress,
  WorldLangProgress,
  WorldLanguageId,
} from '../types'
import { normalizeTargetLevel } from './targetGoal'

const LEGACY_PROGRESS_KEY = 'minato_studio_progress_v1'
const LEGACY_SETTINGS_KEY = 'minato_studio_settings_v1'
const GUEST_PROGRESS_KEY = 'apprendre_japonais_progress_guest_v1'
const USER_PROGRESS_PREFIX = 'apprendre_japonais_progress_user_'
const SETTINGS_KEY = 'apprendre_japonais_settings_v1'
const SYNC_PREFIX = 'JPB2:'

const memoryFallback = new Map<string, string>()

export const safeStorage = {
  getItem(key: string): string | null {
    if (typeof window !== 'undefined') {
      try {
        const val = window.localStorage.getItem(key)
        if (val !== null) return val
      } catch {
        // Fallback when localStorage is blocked inside sandboxed iframes
      }
    }
    return memoryFallback.get(key) ?? null
  },
  setItem(key: string, value: string): void {
    memoryFallback.set(key, value)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, value)
      } catch {
        // Keep in-memory copy when storage is restricted
      }
    }
  },
  removeItem(key: string): void {
    memoryFallback.delete(key)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(key)
      } catch {
        // Ignore storage restriction
      }
    }
  },
}

export function getProgressStorageKey(accountId?: string | null): string {
  return accountId ? `${USER_PROGRESS_PREFIX}${accountId}` : GUEST_PROGRESS_KEY
}

export function getTodayIsoDate(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getDefaultWorldLangProgress(): WorldLangProgress {
  return {
    currentLevel: 'A1',
    targetLevel: 'B2',
    masteredScriptIds: [],
    completedLessonIds: [],
    lessonScores: {},
    checkedCanDoIds: [],
    completedReadingIds: [],
    srsCards: {},
  }
}

export function createDefaultWorldLanguagesMap(): Record<WorldLanguageId, WorldLangProgress> {
  return {
    es: getDefaultWorldLangProgress(),
    ko: getDefaultWorldLangProgress(),
    ru: getDefaultWorldLangProgress(),
    zh: getDefaultWorldLangProgress(),
  }
}

export function getDefaultProgress(): UserProgress {
  return {
    version: 1,
    targetLevel: 'B2',
    currentLevel: 'A1',
    dailyGoalMinutes: 45,
    xp: 0,
    streakDays: 1,
    lastActiveDate: getTodayIsoDate(),
    todayMinutes: 0,
    totalMinutes: 0,
    masteredKanaIds: [],
    completedLessonIds: [],
    lessonScores: {},
    checkedCanDoIds: [],
    completedReadingIds: [],
    srsCards: {},
    customCards: [],
    worldLanguages: createDefaultWorldLanguagesMap(),
  }
}

export function getDefaultSettings(): AppSettings {
  return {
    showFurigana: true,
    showRomaji: true,
    darkMode: false,
    ttsRate: 0.92,
    srsDirection: 'jp-fr',
  }
}

function daysBetweenIso(prevDate: string, currDate: string): number {
  const a = new Date(prevDate + 'T00:00:00Z').getTime()
  const b = new Date(currDate + 'T00:00:00Z').getTime()
  if (Number.isNaN(a) || Number.isNaN(b)) return 0
  return Math.round((b - a) / 86_400_000)
}

export function refreshStreak(progress: UserProgress): UserProgress {
  const today = getTodayIsoDate()
  if (progress.lastActiveDate === today) {
    return progress
  }
  const diff = daysBetweenIso(progress.lastActiveDate, today)
  return {
    ...progress,
    lastActiveDate: today,
    todayMinutes: 0,
    streakDays: diff === 1 ? progress.streakDays + 1 : 1,
  }
}

function normalizeWorldLangEntry(raw?: Partial<WorldLangProgress>): WorldLangProgress {
  const base = getDefaultWorldLangProgress()
  if (!raw || typeof raw !== 'object') return base
  return {
    ...base,
    ...raw,
    targetLevel: normalizeTargetLevel(raw.targetLevel),
    masteredScriptIds: Array.isArray(raw.masteredScriptIds) ? raw.masteredScriptIds : [],
    completedLessonIds: Array.isArray(raw.completedLessonIds) ? raw.completedLessonIds : [],
    checkedCanDoIds: Array.isArray(raw.checkedCanDoIds) ? raw.checkedCanDoIds : [],
    completedReadingIds: Array.isArray(raw.completedReadingIds) ? raw.completedReadingIds : [],
    lessonScores:
      raw.lessonScores && typeof raw.lessonScores === 'object' ? raw.lessonScores : {},
    srsCards: raw.srsCards && typeof raw.srsCards === 'object' ? raw.srsCards : {},
  }
}

export function normalizeProgress(parsed: Partial<UserProgress>): UserProgress {
  const base = getDefaultProgress()
  const rawWl = parsed.worldLanguages
  return refreshStreak({
    ...base,
    ...parsed,
    targetLevel: normalizeTargetLevel(parsed.targetLevel),
    masteredKanaIds: Array.isArray(parsed.masteredKanaIds) ? parsed.masteredKanaIds : [],
    completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
    checkedCanDoIds: Array.isArray(parsed.checkedCanDoIds) ? parsed.checkedCanDoIds : [],
    completedReadingIds: Array.isArray(parsed.completedReadingIds) ? parsed.completedReadingIds : [],
    customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
    lessonScores:
      parsed.lessonScores && typeof parsed.lessonScores === 'object' ? parsed.lessonScores : {},
    srsCards: parsed.srsCards && typeof parsed.srsCards === 'object' ? parsed.srsCards : {},
    worldLanguages: {
      es: normalizeWorldLangEntry(rawWl?.es),
      ko: normalizeWorldLangEntry(rawWl?.ko),
      ru: normalizeWorldLangEntry(rawWl?.ru),
      zh: normalizeWorldLangEntry(rawWl?.zh),
    },
  })
}

export function loadProgress(accountId?: string | null): UserProgress {
  try {
    const key = getProgressStorageKey(accountId)
    let raw = safeStorage.getItem(key)
    if (!raw && !accountId) {
      const legacy = safeStorage.getItem(LEGACY_PROGRESS_KEY)
      if (legacy) {
        safeStorage.setItem(GUEST_PROGRESS_KEY, legacy)
        raw = legacy
      }
    }
    if (!raw) return getDefaultProgress()
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return normalizeProgress(parsed)
  } catch {
    return getDefaultProgress()
  }
}

export function saveProgress(progress: UserProgress, accountId?: string | null): void {
  try {
    safeStorage.setItem(getProgressStorageKey(accountId), JSON.stringify(progress))
  } catch {
    // Ignore serialization errors
  }
}

export function deleteStoredProgress(accountId: string): void {
  safeStorage.removeItem(getProgressStorageKey(accountId))
}

export function loadSettings(): AppSettings {
  try {
    let raw = safeStorage.getItem(SETTINGS_KEY)
    if (!raw) {
      const legacy = safeStorage.getItem(LEGACY_SETTINGS_KEY)
      if (legacy) {
        safeStorage.setItem(SETTINGS_KEY, legacy)
        raw = legacy
      }
    }
    if (!raw) return getDefaultSettings()
    return { ...getDefaultSettings(), ...(JSON.parse(raw) as Partial<AppSettings>) }
  } catch {
    return getDefaultSettings()
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    safeStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // Ignore storage errors
  }
}

export function validateImportedProgress(rawJson: string): UserProgress | null {
  try {
    const parsed = JSON.parse(rawJson) as Partial<UserProgress>
    if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'number') {
      return null
    }
    return normalizeProgress(parsed)
  } catch {
    return null
  }
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function base64ToUtf8(b64: string): string {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

export function encodeSyncCode(account: UserAccount, progress: UserProgress): string {
  const payload = JSON.stringify({ v: 1, account, progress })
  return `${SYNC_PREFIX}${utf8ToBase64(payload)}`
}

export function decodeSyncCode(
  rawCode: string
): { account: UserAccount; progress: UserProgress } | null {
  try {
    const trimmed = rawCode.trim()
    if (!trimmed.startsWith(SYNC_PREFIX)) return null
    const encoded = trimmed.slice(SYNC_PREFIX.length)
    const json = base64ToUtf8(encoded)
    const parsed = JSON.parse(json) as {
      v?: number
      account?: Partial<UserAccount>
      progress?: Partial<UserProgress>
    }
    if (
      !parsed ||
      !parsed.account ||
      typeof parsed.account.id !== 'string' ||
      typeof parsed.account.username !== 'string' ||
      typeof parsed.account.email !== 'string' ||
      typeof parsed.account.passwordHash !== 'string' ||
      !parsed.progress ||
      typeof parsed.progress.version !== 'number'
    ) {
      return null
    }
    const account: UserAccount = {
      id: parsed.account.id,
      username: parsed.account.username,
      email: parsed.account.email,
      passwordHash: parsed.account.passwordHash,
      salt: parsed.account.salt ?? '',
      avatarColor: parsed.account.avatarColor ?? '#1E3A5F',
      createdAt: parsed.account.createdAt ?? new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    }
    return {
      account,
      progress: normalizeProgress(parsed.progress),
    }
  } catch {
    return null
  }
}

export function downloadProgressBackup(progress: UserProgress, label?: string): void {
  const safeLabel = (label || 'invite')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-|-$/g, '') || 'invite'
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `apprendre-les-langues-${safeLabel}-${getTodayIsoDate()}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
