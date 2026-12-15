import React from 'react'
import { ArrowLeft, Check, Moon, Sun, UserCircle2 } from 'lucide-react'
import { STUDY_LANGUAGE_META } from '../data/worldLanguagesData'
import type { AppSettings, CefrLevel, StudyLanguage, TargetLevel, UserAccount } from '../types'
import { TARGET_LEVEL_OPTIONS } from '../utils/targetGoal'

interface TopBarProps {
  activeLanguage: StudyLanguage
  onSelectLanguage: (lang: StudyLanguage) => void
  onGoHome: () => void
  currentLevel: CefrLevel
  targetLevel: TargetLevel
  onUpdateTargetLevel: (level: TargetLevel) => void
  settings: AppSettings
  activeAccount: UserAccount | null
  lastSavedAt: string | null
  onToggleSetting: (key: 'showFurigana' | 'showRomaji' | 'darkMode') => void
  onOpenAccountModal: () => void
}

const LANG_IDS: StudyLanguage[] = ['ja', 'es', 'ko', 'ru', 'zh']

const TOOLTIP_BY_TARGET: Record<TargetLevel, string> = {
  B1: 'Viser B1 (autonomie)',
  B2: 'Viser B2 (maîtrise avancée)',
  B1_B2: 'Viser les deux : B1 et B2',
}

export const TopBar: React.FC<TopBarProps> = ({
  activeLanguage,
  onSelectLanguage,
  onGoHome,
  currentLevel,
  targetLevel,
  onUpdateTargetLevel,
  settings,
  activeAccount,
  lastSavedAt,
  onToggleSetting,
  onOpenAccountModal,
}) => {
  const meta = STUDY_LANGUAGE_META[activeLanguage]

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onGoHome}
            className="lg:hidden inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--text-ink-muted)] hover:text-[var(--text-ink)] cursor-pointer"
            title="Revenir à l'écran des 5 langues"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Langues</span>
          </button>

          <span
            className="lg:hidden hanko-seal w-7 h-7 text-xs font-jp-serif"
            style={{ borderColor: meta.accentHex, color: meta.accentHex }}
          >
            {meta.scriptMonogram}
          </span>

          {/* Mobile language selector without broken Windows flag emojis */}
          <select
            value={activeLanguage}
            onChange={(e) => onSelectLanguage(e.target.value as StudyLanguage)}
            className="lg:hidden px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-bold"
            aria-label="Choisir la langue"
          >
            {LANG_IDS.map((id) => (
              <option key={id} value={id}>
                {STUDY_LANGUAGE_META[id].scriptMonogram} {STUDY_LANGUAGE_META[id].nameFr}
              </option>
            ))}
          </select>

          {/* 3-choice Target Segmented Control (B1 | B2 | B1 & B2) */}
          <div className="flex items-center gap-2 flex-wrap">
            <div
              className="segmented-control"
              role="group"
              aria-label="Choisir votre objectif cible : B1, B2 ou les deux"
            >
              <span className="hidden sm:inline pl-2 pr-1 text-[11px] font-bold text-[var(--text-ink-muted)]">
                Cap :
              </span>
              {TARGET_LEVEL_OPTIONS.map((opt) => {
                const active = targetLevel === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onUpdateTargetLevel(opt.value)}
                    aria-pressed={active}
                    title={TOOLTIP_BY_TARGET[opt.value]}
                    className={`segmented-pill ${active ? 'segmented-pill-active' : ''}`}
                  >
                    {opt.shortLabel}
                  </button>
                )
              })}
            </div>

            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] kpi-value">
              Niveau : {currentLevel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeLanguage === 'ja' && (
            <button
              type="button"
              onClick={() => onToggleSetting('showFurigana')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                settings.showFurigana
                  ? 'border-[var(--indigo-aizome)]/40 bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
              }`}
              title="Afficher ou masquer les lectures hiragana (Furigana)"
            >
              ふりがな
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleSetting('showRomaji')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              settings.showRomaji
                ? 'border-[var(--indigo-aizome)]/40 bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]'
                : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
            }`}
            title="Afficher ou masquer la translittération (Romaji / Pinyin / Latin)"
          >
            {activeLanguage === 'zh' ? 'Pinyin' : 'Romaji'}
          </button>

          <button
            type="button"
            onClick={onOpenAccountModal}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
              activeAccount
                ? 'border-[var(--matcha-ok)]/40 bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--indigo-aizome)] hover:border-[var(--indigo-aizome)]/50'
            }`}
            title="Gérer mon compte et sauvegarder ma progression"
          >
            {activeAccount ? (
              <>
                <span
                  className="w-4 h-4 rounded-full text-[9px] text-white flex items-center justify-center font-extrabold"
                  style={{ backgroundColor: activeAccount.avatarColor }}
                >
                  {activeAccount.username.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[88px] truncate">{activeAccount.username}</span>
                <Check className="w-3 h-3 hidden sm:inline" />
                {lastSavedAt && (
                  <span className="hidden xl:inline text-[10px] opacity-80">
                    · Sauvegardé
                  </span>
                )}
              </>
            ) : (
              <>
                <UserCircle2 className="w-4 h-4" />
                <span className="hidden sm:inline">Compte</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleSetting('darkMode')}
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] cursor-pointer transition-colors"
            title={settings.darkMode ? 'Passer au thème clair' : 'Passer au thème sombre'}
            aria-label="Changer le thème"
          >
            {settings.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
