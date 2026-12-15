import type { AuthSession, CefrLevel, TargetLevel, UserAccount, UserProgress } from '../types'
import {
  decodeSyncCode,
  deleteStoredProgress,
  getDefaultProgress,
  loadProgress,
  safeStorage,
  saveProgress,
} from './storage'
import { normalizeTargetLevel } from './targetGoal'

const ACCOUNTS_KEY = 'apprendre_japonais_accounts_v1'
const SESSION_KEY = 'apprendre_japonais_session_v1'

export const AVATAR_COLORS = [
  '#1E3A5F', // Aizome Indigo
  '#C83E2B', // Shu-iro Vermillon
  '#2E6F4E', // Matcha Vert
  '#B4690E', // Yuzu Ambre
  '#6D3B8E', // Murasaki Violet
  '#0F766E', // Asagi Turquoise
]

function sha256Fallback(ascii: string): string {
  const bytes = new TextEncoder().encode(ascii)
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ])
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ])

  const bitLen = bytes.length * 8
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64
  const padded = new Uint8Array(paddedLen)
  padded.set(bytes)
  padded[bytes.length] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false)
  view.setUint32(paddedLen - 4, bitLen >>> 0, false)

  const W = new Uint32Array(64)
  const rrot = (x: number, n: number) => (x >>> n) | (x << (32 - n))

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      W[i] = view.getUint32(offset + i * 4, false)
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rrot(W[i - 15], 7) ^ rrot(W[i - 15], 18) ^ (W[i - 15] >>> 3)
      const s1 = rrot(W[i - 2], 17) ^ rrot(W[i - 2], 19) ^ (W[i - 2] >>> 10)
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0
    }
    let [a, b, c, d, e, f, g, h] = H
    for (let i = 0; i < 64; i++) {
      const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25)
      const ch = (e & f) ^ (~e & g)
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0
      const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22)
      const maj = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (S0 + maj) >>> 0
      h = g
      g = f
      f = e
      e = (d + temp1) >>> 0
      d = c
      c = b
      b = a
      a = (temp1 + temp2) >>> 0
    }
    H[0] = (H[0] + a) >>> 0
    H[1] = (H[1] + b) >>> 0
    H[2] = (H[2] + c) >>> 0
    H[3] = (H[3] + d) >>> 0
    H[4] = (H[4] + e) >>> 0
    H[5] = (H[5] + f) >>> 0
    H[6] = (H[6] + g) >>> 0
    H[7] = (H[7] + h) >>> 0
  }

  return Array.from(H)
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('')
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.subtle) {
    try {
      const buf = await globalThis.crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(input)
      )
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
    } catch {
      // Fallback when crypto.subtle fails in insecure iframe context
    }
  }
  return sha256Fallback(input)
}

function generateRandomToken(length = 16): string {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const arr = new Uint8Array(length)
    globalThis.crypto.getRandomValues(arr)
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`
}

export function listAccounts(): UserAccount[] {
  try {
    const raw = safeStorage.getItem(ACCOUNTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as UserAccount[]) : []
  } catch {
    return []
  }
}

function saveAccounts(accounts: UserAccount[]): void {
  safeStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function getActiveSession(): AuthSession | null {
  try {
    const raw = safeStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<AuthSession>
    if (!parsed || typeof parsed.accountId !== 'string') return null
    return { accountId: parsed.accountId, loggedInAt: parsed.loggedInAt ?? new Date().toISOString() }
  } catch {
    return null
  }
}

function setActiveSession(accountId: string): void {
  const session: AuthSession = {
    accountId,
    loggedInAt: new Date().toISOString(),
  }
  safeStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function getActiveAccount(): UserAccount | null {
  const session = getActiveSession()
  if (!session) return null
  return listAccounts().find((a) => a.id === session.accountId) ?? null
}

export async function registerAccount(input: {
  username: string
  email: string
  password: string
  startingLevel: CefrLevel
  targetLevel: TargetLevel
  avatarColor: string
  guestProgress?: UserProgress
  migrateGuest?: boolean
}): Promise<{ ok: true; account: UserAccount; progress: UserProgress } | { ok: false; error: string }> {
  const username = input.username.trim()
  const email = input.email.trim().toLowerCase()
  const password = input.password

  if (username.length < 2) {
    return { ok: false, error: 'Le pseudo doit contenir au moins 2 caractères.' }
  }
  if (!email || email.length < 3) {
    return { ok: false, error: 'Veuillez renseigner un e-mail ou identifiant valide.' }
  }
  if (password.length < 6) {
    return { ok: false, error: 'Le mot de passe doit contenir au moins 6 caractères.' }
  }

  const accounts = listAccounts()
  if (accounts.some((a) => a.email.toLowerCase() === email)) {
    return { ok: false, error: 'Un compte utilise déjà cet e-mail / identifiant.' }
  }
  if (accounts.some((a) => a.username.toLowerCase() === username.toLowerCase())) {
    return { ok: false, error: 'Ce pseudo est déjà pris.' }
  }

  const salt = generateRandomToken(12)
  const passwordHash = await hashPassword(password, salt)
  const now = new Date().toISOString()
  const account: UserAccount = {
    id: `usr_${generateRandomToken(8)}`,
    username,
    email,
    passwordHash,
    salt,
    avatarColor: input.avatarColor || AVATAR_COLORS[0],
    createdAt: now,
    lastLoginAt: now,
  }

  saveAccounts([...accounts, account])
  setActiveSession(account.id)

  const baseProgress =
    input.migrateGuest && input.guestProgress ? { ...input.guestProgress } : getDefaultProgress()
  const initialProgress: UserProgress = {
    ...baseProgress,
    currentLevel: input.startingLevel,
    targetLevel: normalizeTargetLevel(input.targetLevel),
  }
  saveProgress(initialProgress, account.id)

  return { ok: true, account, progress: initialProgress }
}

export async function loginAccount(
  identifier: string,
  password: string
): Promise<{ ok: true; account: UserAccount; progress: UserProgress } | { ok: false; error: string }> {
  const idClean = identifier.trim().toLowerCase()
  if (!idClean || !password) {
    return { ok: false, error: 'Veuillez saisir votre identifiant et votre mot de passe.' }
  }

  const accounts = listAccounts()
  const found = accounts.find(
    (a) => a.email.toLowerCase() === idClean || a.username.toLowerCase() === idClean
  )
  if (!found) {
    return { ok: false, error: 'Aucun compte trouvé avec cet identifiant ou e-mail.' }
  }

  const attemptHash = await hashPassword(password, found.salt)
  if (attemptHash !== found.passwordHash) {
    return { ok: false, error: 'Mot de passe incorrect.' }
  }

  const updatedAccount: UserAccount = {
    ...found,
    lastLoginAt: new Date().toISOString(),
  }
  saveAccounts(accounts.map((a) => (a.id === found.id ? updatedAccount : a)))
  setActiveSession(found.id)
  const progress = loadProgress(found.id)

  return { ok: true, account: updatedAccount, progress }
}

export function logoutAccount(): void {
  safeStorage.removeItem(SESSION_KEY)
}

export function updateAccountProfile(
  accountId: string,
  patch: { username?: string; avatarColor?: string }
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const accounts = listAccounts()
  const idx = accounts.findIndex((a) => a.id === accountId)
  if (idx === -1) {
    return { ok: false, error: 'Compte introuvable.' }
  }

  const nextName = patch.username !== undefined ? patch.username.trim() : accounts[idx].username
  if (nextName.length < 2) {
    return { ok: false, error: 'Le pseudo doit contenir au moins 2 caractères.' }
  }
  if (
    accounts.some(
      (a) => a.id !== accountId && a.username.toLowerCase() === nextName.toLowerCase()
    )
  ) {
    return { ok: false, error: 'Ce pseudo est déjà utilisé.' }
  }

  const updated: UserAccount = {
    ...accounts[idx],
    username: nextName,
    avatarColor: patch.avatarColor ?? accounts[idx].avatarColor,
  }
  accounts[idx] = updated
  saveAccounts(accounts)
  return { ok: true, account: updated }
}

export async function changeAccountPassword(
  accountId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (newPassword.length < 6) {
    return { ok: false, error: 'Le nouveau mot de passe doit faire au moins 6 caractères.' }
  }
  const accounts = listAccounts()
  const idx = accounts.findIndex((a) => a.id === accountId)
  if (idx === -1) return { ok: false, error: 'Compte introuvable.' }

  const oldHash = await hashPassword(currentPassword, accounts[idx].salt)
  if (oldHash !== accounts[idx].passwordHash) {
    return { ok: false, error: 'Mot de passe actuel incorrect.' }
  }

  const newSalt = generateRandomToken(12)
  const newHash = await hashPassword(newPassword, newSalt)
  accounts[idx] = {
    ...accounts[idx],
    salt: newSalt,
    passwordHash: newHash,
  }
  saveAccounts(accounts)
  return { ok: true }
}

export function deleteAccount(accountId: string): void {
  const remaining = listAccounts().filter((a) => a.id !== accountId)
  saveAccounts(remaining)
  deleteStoredProgress(accountId)
  const session = getActiveSession()
  if (session?.accountId === accountId) {
    logoutAccount()
  }
}

export function importSyncCode(
  rawCode: string
): { ok: true; account: UserAccount; progress: UserProgress } | { ok: false; error: string } {
  const decoded = decodeSyncCode(rawCode)
  if (!decoded) {
    return { ok: false, error: 'Code de synchronisation invalide ou corrompu (doit commencer par JPB2:).' }
  }
  const accounts = listAccounts()
  const existingIdx = accounts.findIndex((a) => a.id === decoded.account.id)
  if (existingIdx >= 0) {
    accounts[existingIdx] = decoded.account
  } else {
    accounts.push(decoded.account)
  }
  saveAccounts(accounts)
  saveProgress(decoded.progress, decoded.account.id)
  setActiveSession(decoded.account.id)

  return { ok: true, account: decoded.account, progress: decoded.progress }
}
