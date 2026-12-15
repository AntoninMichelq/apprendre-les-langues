import React, { useEffect, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  KeyRound,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react'
import type { CefrLevel, TargetLevel, UserAccount, UserProgress } from '../types'
import {
  AVATAR_COLORS,
  changeAccountPassword,
  deleteAccount,
  importSyncCode,
  loginAccount,
  logoutAccount,
  registerAccount,
  updateAccountProfile,
} from '../utils/auth'
import { downloadProgressBackup, encodeSyncCode, validateImportedProgress } from '../utils/storage'

interface AccountModalProps {
  isOpen: boolean
  activeAccount: UserAccount | null
  progress: UserProgress
  lastSavedAt: string | null
  onClose: () => void
  onAuthSuccess: (account: UserAccount, nextProgress: UserProgress, notice: string) => void
  onLogout: () => void
  onAccountUpdated: (account: UserAccount, notice: string) => void
  onImportProgress: (next: UserProgress) => void
  onNotify: (msg: string) => void
}

type GuestTab = 'register' | 'login' | 'sync'

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  activeAccount,
  progress,
  lastSavedAt,
  onClose,
  onAuthSuccess,
  onLogout,
  onAccountUpdated,
  onImportProgress,
  onNotify,
}) => {
  const [guestTab, setGuestTab] = useState<GuestTab>('register')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  // Register fields
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0])
  const [startingLevel, setStartingLevel] = useState<CefrLevel>(progress.currentLevel)
  const [targetLevel, setTargetLevel] = useState<TargetLevel>(progress.targetLevel)
  const [migrateGuest, setMigrateGuest] = useState(true)

  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Sync restore field
  const [restoreCode, setRestoreCode] = useState('')

  // Connected profile edit
  const [editUsername, setEditUsername] = useState(activeAccount?.username ?? '')
  const [editColor, setEditColor] = useState(activeAccount?.avatarColor ?? AVATAR_COLORS[0])
  const [currPwd, setCurrPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [generatedSync, setGeneratedSync] = useState<string | null>(null)
  const [copiedSync, setCopiedSync] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    setError(null)
    setConfirmDelete(false)
    setGeneratedSync(null)
    setStartingLevel(progress.currentLevel)
    setTargetLevel(progress.targetLevel)
    if (activeAccount) {
      setEditUsername(activeAccount.username)
      setEditColor(activeAccount.avatarColor)
    }
  }, [isOpen, activeAccount, progress.currentLevel, progress.targetLevel])

  if (!isOpen) return null

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const res = await registerAccount({
      username,
      email,
      password,
      startingLevel,
      targetLevel,
      avatarColor,
      guestProgress: progress,
      migrateGuest,
    })
    setBusy(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setPassword('')
    onAuthSuccess(res.account, res.progress, `Bienvenue ${res.account.username} ! Compte créé et progression sauvegardée.`)
    onClose()
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const res = await loginAccount(loginIdentifier, loginPassword)
    setBusy(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setLoginPassword('')
    onAuthSuccess(res.account, res.progress, `Bon retour ${res.account.username} ! Progression chargée.`)
    onClose()
  }

  const handleImportCode = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const res = importSyncCode(restoreCode)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setRestoreCode('')
    onAuthSuccess(res.account, res.progress, `Compte ${res.account.username} restauré avec sa progression !`)
    onClose()
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeAccount) return
    setError(null)
    const res = updateAccountProfile(activeAccount.id, {
      username: editUsername,
      avatarColor: editColor,
    })
    if (!res.ok) {
      setError(res.error)
      return
    }
    onAccountUpdated(res.account, 'Profil mis à jour.')
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeAccount) return
    setError(null)
    const res = await changeAccountPassword(activeAccount.id, currPwd, newPwd)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setCurrPwd('')
    setNewPwd('')
    onNotify('Mot de passe mis à jour avec succès.')
  }

  const handleGenerateSync = () => {
    if (!activeAccount) return
    const code = encodeSyncCode(activeAccount, progress)
    setGeneratedSync(code)
    setCopiedSync(false)
  }

  const handleCopySync = async () => {
    if (!generatedSync) return
    try {
      await navigator.clipboard.writeText(generatedSync)
      setCopiedSync(true)
      onNotify('Code de synchronisation copié dans le presse-papiers !')
    } catch {
      onNotify('Sélectionnez et copiez le code manuellement.')
    }
  }

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : ''
      const parsed = validateImportedProgress(text)
      if (!parsed) {
        setError('Fichier JSON de sauvegarde invalide.')
        return
      }
      onImportProgress(parsed)
      onNotify('Sauvegarde JSON restaurée sur votre compte !')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const totalOtherLessons = Object.values(progress.worldLanguages).reduce(
    (s, wl) => s + wl.completedLessonIds.length,
    0
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="surface-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2.5">
            {activeAccount ? (
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-extrabold text-sm shrink-0"
                style={{ backgroundColor: activeAccount.avatarColor }}
              >
                {activeAccount.username.slice(0, 2).toUpperCase()}
              </div>
            ) : (
              <span className="hanko-seal px-2 py-0.5 text-xs">アカウント</span>
            )}
            <div>
              <h2 className="text-lg font-extrabold">
                {activeAccount ? `Compte : ${activeAccount.username}` : 'Compte & Sauvegarde de progression'}
              </h2>
              <p className="text-xs text-[var(--text-ink-muted)]">
                {activeAccount
                  ? `Connecté (${activeAccount.email}) · Sauvegarde automatique locale active`
                  : 'Créez un compte pour isoler, sécuriser et transférer votre progression entre appareils'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--bg-surface-muted)] text-[var(--text-ink-muted)] cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)] text-xs font-semibold">
            {error}
          </div>
        )}

        {!activeAccount ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'register', label: 'Créer un compte', icon: UserPlus },
                  { id: 'login', label: 'Se connecter', icon: LogIn },
                  { id: 'sync', label: 'Restaurer via code', icon: KeyRound },
                ] as const
              ).map((t) => {
                const Icon = t.icon
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setGuestTab(t.id)
                      setError(null)
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      guestTab === t.id
                        ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                        : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t.label}
                  </button>
                )
              })}
            </div>

            {guestTab === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">Pseudo *</label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Ex : Lucas"
                      className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">E-mail ou identifiant *</label>
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="lucas@exemple.fr"
                      className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold block mb-1">Mot de passe (min. 6 caractères) *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">Niveau de départ</label>
                    <select
                      value={startingLevel}
                      onChange={(e) => setStartingLevel(e.target.value as CefrLevel)}
                      className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                    >
                      <option value="A1">0 → A1 (Débutant complet)</option>
                      <option value="A2">A2 (Bases déjà acquises)</option>
                      <option value="B1">B1 (Intermédiaire)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Objectif visé</label>
                    <select
                      value={targetLevel}
                      onChange={(e) => setTargetLevel(e.target.value as TargetLevel)}
                      className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                    >
                      <option value="B1">Niveau B1 (Autonomie)</option>
                      <option value="B2">Niveau B2 (Maîtrise avancée)</option>
                      <option value="B1_B2">Les deux (B1 et B2)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold block mb-1.5">Couleur d’avatar</label>
                  <div className="flex gap-2">
                    {AVATAR_COLORS.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setAvatarColor(col)}
                        className={`w-7 h-7 rounded-full cursor-pointer border-2 ${
                          avatarColor === col ? 'border-[var(--text-ink)] scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: col }}
                        aria-label={`Couleur ${col}`}
                      />
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs surface-muted p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={migrateGuest}
                    onChange={(e) => setMigrateGuest(e.target.checked)}
                    className="accent-[var(--indigo-aizome)]"
                  />
                  <span>
                    Transférer ma progression en cours (<strong>{progress.xp} XP</strong>,{' '}
                    {progress.completedLessonIds.length} leçon(s) JP) vers ce nouveau compte
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
                >
                  {busy ? 'Création…' : 'Créer mon compte et sauvegarder'}
                </button>
              </form>
            )}

            {guestTab === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-bold block mb-1">E-mail ou pseudo</label>
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="lucas@exemple.fr ou Lucas"
                    className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">Mot de passe</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
                >
                  {busy ? 'Connexion…' : 'Se connecter'}
                </button>
              </form>
            )}

            {guestTab === 'sync' && (
              <form onSubmit={handleImportCode} className="space-y-3">
                <p className="text-xs text-[var(--text-ink-muted)]">
                  Collez votre Code de synchronisation portable (<code>JPB2:...</code>) généré sur un autre navigateur ou Google Sites.
                </p>
                <textarea
                  rows={4}
                  required
                  value={restoreCode}
                  onChange={(e) => setRestoreCode(e.target.value)}
                  placeholder="JPB2:eyJ2IjoxLC..."
                  className="w-full p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono-code text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer"
                >
                  Restaurer mon compte & ma progression
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {/* Status card */}
            <div className="p-4 rounded-xl bg-[var(--matcha-soft)] border border-[var(--matcha-ok)]/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--matcha-ok)]">
                <ShieldCheck className="w-5 h-5" />
                <span>
                  Progression sauvegardée automatiquement{' '}
                  {lastSavedAt ? `(à ${lastSavedAt})` : ''}
                </span>
              </div>
              <div className="text-xs font-bold">
                {progress.xp} XP · {progress.completedLessonIds.length} leçon(s) JP ·{' '}
                {totalOtherLessons} leçon(s) ES/KO/RU/ZH
              </div>
            </div>

            {/* Edit profile */}
            <form onSubmit={handleSaveProfile} className="surface-muted p-4 space-y-3">
              <div className="text-xs font-bold uppercase text-[var(--text-ink-muted)]">
                Profil utilisateur
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                />
                <div className="flex gap-1.5">
                  {AVATAR_COLORS.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setEditColor(col)}
                      className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                        editColor === col ? 'border-[var(--text-ink)] scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                >
                  Enregistrer
                </button>
              </div>
            </form>

            {/* Sync code portable */}
            <div className="surface-muted p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase text-[var(--text-ink-muted)]">
                    Code de synchronisation multi-appareils / Google Sites
                  </div>
                  <p className="text-xs text-[var(--text-ink-muted)] mt-0.5">
                    Permet de transférer compte + progression complète sans serveur externe.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateSync}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] text-xs font-bold cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Générer mon code
                </button>
              </div>

              {generatedSync && (
                <div className="space-y-2">
                  <textarea
                    readOnly
                    rows={3}
                    value={generatedSync}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono-code text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={handleCopySync}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--matcha-ok)] text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedSync ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedSync ? 'Copié !' : 'Copier le code'}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => downloadProgressBackup(progress, activeAccount.username)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exporter JSON
                </button>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Importer JSON
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJsonFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Change password */}
            <form onSubmit={handlePasswordChange} className="surface-muted p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase text-[var(--text-ink-muted)]">
                Changer le mot de passe
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="password"
                  required
                  value={currPwd}
                  onChange={(e) => setCurrPwd(e.target.value)}
                  placeholder="Mot de passe actuel"
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  placeholder="Nouveau (min 6 car.)"
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:bg-[var(--bg-inset)] text-xs font-bold cursor-pointer"
                >
                  Modifier
                </button>
              </div>
            </form>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => {
                  logoutAccount()
                  onLogout()
                  onClose()
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Se déconnecter (passer en Invité)
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[var(--vermilion-hanko)] hover:bg-[var(--vermilion-soft)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Supprimer le compte
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      deleteAccount(activeAccount.id)
                      onLogout()
                      onClose()
                      onNotify('Compte supprimé.')
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[var(--vermilion-hanko)] text-white text-xs font-bold cursor-pointer"
                  >
                    Confirmer suppression
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs cursor-pointer"
                  >
                    Annuler
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
