import React from 'react'
import { ArrowRight, Moon, Sun, UserCircle2 } from 'lucide-react'
import type { AppSettings, StudyLanguage, TargetLevel, UserAccount, UserProgress } from '../types'
import { LESSONS } from '../data/lessonsData'
import { STUDY_LANGUAGE_META, WORLD_LANGUAGES_LIST } from '../data/worldLanguagesData'
import { getSrsStats } from '../utils/srs'
import {
  TARGET_LEVEL_OPTIONS,
  formatExamForTarget,
  formatTargetGoal,
} from '../utils/targetGoal'

interface HomeHubViewProps {
  progress: UserProgress
  activeAccount: UserAccount | null
  settings: AppSettings
  onSelectLanguage: (lang: StudyLanguage) => void
  onUpdateAllTargetLevels: (level: TargetLevel) => void
  onToggleDarkMode: () => void
  onOpenAccountModal: () => void
}

export const HomeHubView: React.FC<HomeHubViewProps> = ({
  progress,
  activeAccount,
  settings,
  onSelectLanguage,
  onUpdateAllTargetLevels,
  onToggleDarkMode,
  onOpenAccountModal,
}) => {
  const jaMeta = STUDY_LANGUAGE_META.ja
  const jaDone = progress.completedLessonIds.length
  const jaTotal = LESSONS.length
  const jaPct = Math.round((jaDone / Math.max(1, jaTotal)) * 100)
  const jaSrs = getSrsStats(progress.srsCards)

  const worldDueTotal = WORLD_LANGUAGES_LIST.reduce(
    (sum, pack) => sum + getSrsStats(progress.worldLanguages[pack.id].srsCards).dueCount,
    0
  )
  const totalDue = jaSrs.dueCount + worldDueTotal

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-ink)]">
      {/* Minimal header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)]/70 bg-[var(--bg-canvas)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="hanko-seal w-7 h-7 text-xs font-jp-serif shrink-0"
              style={{ borderColor: jaMeta.accentHex, color: jaMeta.accentHex }}
              aria-hidden="true"
            >
              {jaMeta.scriptMonogram}
            </span>
            <span className="font-bold text-sm sm:text-base tracking-tight truncate">
              Apprendre les Langues
            </span>
            <span className="hidden sm:inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
              5 langues
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAccountModal}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                activeAccount
                  ? 'border-[var(--matcha-ok)]/40 bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--indigo-aizome)] hover:border-[var(--indigo-aizome)]/50'
              }`}
              title="Compte et synchronisation"
            >
              {activeAccount ? (
                <>
                  <span
                    className="w-4 h-4 rounded-full text-[9px] text-white flex items-center justify-center font-extrabold"
                    style={{ backgroundColor: activeAccount.avatarColor }}
                  >
                    {activeAccount.username.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="max-w-[120px] truncate">{activeAccount.username}</span>
                </>
              ) : (
                <>
                  <UserCircle2 className="w-4 h-4" />
                  <span>Mon compte</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] text-[var(--text-ink-muted)] hover:text-[var(--text-ink)] transition-colors cursor-pointer"
              title={settings.darkMode ? 'Mode clair' : 'Mode sombre'}
              aria-label={settings.darkMode ? 'Activer le mode clair' : 'Activer le mode sombre'}
            >
              {settings.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main focal hub */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9 flex flex-col justify-between gap-6">
        <div>
          {/* Centered headline & 3-option cap */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Quelle langue voulez-vous apprendre ?
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--text-ink-muted)]">
              Choisissez votre langue et votre objectif : écriture, leçons A1 → B2, audio et révisions espacées.
            </p>

            <div className="mt-5 flex flex-col items-center gap-1.5">
              <div
                className="segmented-control"
                role="group"
                aria-label="Choisir votre objectif cible : B1, B2 ou les deux"
              >
                {TARGET_LEVEL_OPTIONS.map((opt) => {
                  const active = progress.targetLevel === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onUpdateAllTargetLevels(opt.value)}
                      aria-pressed={active}
                      className={`segmented-pill ${active ? 'segmented-pill-active' : ''}`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
              <span className="text-[11px] font-medium text-[var(--text-ink-muted)]">
                Objectif sélectionné : Cap {formatTargetGoal(progress.targetLevel)}
              </span>
            </div>
          </div>

          {/* Primary language card: Japanese */}
          <button
            type="button"
            onClick={() => onSelectLanguage('ja')}
            className="mt-7 w-full text-left bento-hero rounded-2xl p-5 sm:p-6 transition hover:border-[var(--indigo-aizome)] hover:-translate-y-0.5 cursor-pointer group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl font-extrabold shrink-0 shadow-xs font-jp-serif"
                  style={{ backgroundColor: jaMeta.accentHex }}
                >
                  {jaMeta.scriptMonogram}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                      {jaMeta.nameFr}
                    </h2>
                    <span className="text-sm font-jp text-[var(--text-ink-muted)]">
                      {jaMeta.nativeName}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]">
                      Parcours complet · Minato JF
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-ink-muted)]">
                    Kana, 48 kanji clés, grammaire structurée et dialogues audio vers{' '}
                    {formatExamForTarget('ja', progress.targetLevel)}.
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 sm:min-w-[200px]">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] kpi-value">
                    Niveau {progress.currentLevel}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-ink-muted)]">
                    {formatExamForTarget('ja', progress.targetLevel)}
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <div className="hidden sm:block w-24">
                    <div className="flex justify-between text-[11px] text-[var(--text-ink-muted)] mb-1 kpi-value">
                      <span>{jaDone}/{jaTotal}</span>
                      <span>{jaPct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-inset)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${jaPct}%`, backgroundColor: jaMeta.accentHex }}
                      />
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--indigo-aizome)] text-white group-hover:opacity-95 transition">
                    {jaDone > 0 ? 'Continuer' : 'Commencer'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* 4 additional language cards */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {WORLD_LANGUAGES_LIST.map((pack) => {
              const meta = STUDY_LANGUAGE_META[pack.id]
              const wp = progress.worldLanguages[pack.id]
              const doneCount = wp.completedLessonIds.length
              const totalCount = pack.lessons.length
              const pct = Math.round((doneCount / Math.max(1, totalCount)) * 100)
              const srsStats = getSrsStats(wp.srsCards)
              const examLabel = formatExamForTarget(pack.id, wp.targetLevel)

              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => onSelectLanguage(pack.id)}
                  className="text-left surface-card p-4 transition hover:border-[var(--indigo-aizome)]/60 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-base font-extrabold shrink-0 shadow-xs"
                        style={{ backgroundColor: meta.accentHex }}
                      >
                        {meta.scriptMonogram}
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--bg-surface-muted)] text-[var(--text-ink)] border border-[var(--border-subtle)] kpi-value">
                        {wp.currentLevel} → {formatTargetGoal(wp.targetLevel)}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-base font-bold tracking-tight">{pack.nameFr}</h3>
                        <span className="text-xs text-[var(--text-ink-muted)]">{pack.nativeName}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-ink-muted)]">
                        Objectif {examLabel}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-ink-muted)] mb-1.5 kpi-value">
                      <span>{doneCount}/{totalCount} leçons</span>
                      <span>
                        {srsStats.dueCount > 0 ? `${srsStats.dueCount} à revoir` : `${pct}%`}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-inset)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: meta.accentHex }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[var(--indigo-aizome)]">
                      <span>Ouvrir le cours</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--text-ink-muted)] group-hover:text-[var(--indigo-aizome)] group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Quiet status line */}
        <footer className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-ink-muted)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 kpi-value">
            <span>Aujourd’hui : {progress.todayMinutes}/{progress.dailyGoalMinutes} min</span>
            <span>·</span>
            <span>Série {progress.streakDays} j</span>
            <span>·</span>
            <span>{progress.xp} XP</span>
            <span>·</span>
            <span>{totalDue} carte{totalDue > 1 ? 's' : ''} à revoir</span>
          </div>

          <button
            type="button"
            onClick={onOpenAccountModal}
            className="text-left sm:text-right font-semibold text-[var(--indigo-aizome)] hover:underline cursor-pointer"
          >
            {activeAccount
              ? `Compte : ${activeAccount.username} (sauvegarde locale)`
              : 'Mode invité — Créer un compte ou coller un code JPB2'}
          </button>
        </footer>
      </main>
    </div>
  )
}
