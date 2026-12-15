import React, { useRef, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react'
import { LESSONS } from '../data/lessonsData'
import { ROADMAP_PHASES } from '../data/minatoEcosystem'
import type {
  CefrLevel,
  NavTab,
  TargetLevel,
  UserAccount,
  UserProgress,
} from '../types'
import { getSrsStats } from '../utils/srs'
import { downloadProgressBackup, validateImportedProgress } from '../utils/storage'
import {
  TARGET_LEVEL_OPTIONS,
  formatExamForTarget,
  formatTargetGoal,
  isLevelOptionalForTarget,
  isLevelTargeted,
} from '../utils/targetGoal'

interface DashboardViewProps {
  progress: UserProgress
  activeAccount: UserAccount | null
  lastSavedAt: string | null
  onNavigate: (tab: NavTab) => void
  onSelectLesson: (lessonId: string) => void
  onUpdateDailyGoal: (minutes: number) => void
  onUpdateTargetLevel: (level: TargetLevel) => void
  onOpenPlacement: () => void
  onOpenAccountModal: () => void
  onImportProgress: (next: UserProgress) => void
  onResetProgress: () => void
  onNotify: (msg: string) => void
}

function addDaysToDateLabel(daysToAdd: number): string {
  const dt = new Date(Date.now() + daysToAdd * 86_400_000)
  return dt.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })
}

const OUTCOMES_BY_TARGET: Record<
  TargetLevel,
  { badge?: 'B1' | 'B2'; text: string }[]
> = {
  B1: [
    { text: 'Parler et voyager au Japon en autonomie (réserver, gérer un imprévu)' },
    { text: 'Lire des mangas, courriels et articles simples (~500 kanji essentiels)' },
    { text: 'Suivre des dialogues quotidiens et contractions orales (JLPT N3)' },
    { text: 'Écrire des messages et courts récits clairs en japonais courant' },
  ],
  B2: [
    { text: 'Lire la presse, des essais et des e-mails complets (~1 000+ kanji)' },
    { text: 'Suivre débats, interviews et films à débit naturel (JLPT N2)' },
    { text: 'Maîtriser le Keigo professionnel (Sonkeigo / Kenjōgo) en entreprise' },
    { text: 'Argumenter et nuancer une opinion avec les connecteurs avancés' },
  ],
  B1_B2: [
    { badge: 'B1', text: 'Voyager et converser avec aisance au quotidien (JLPT N3)' },
    { badge: 'B1', text: 'Décoder les dialogues courants et contractions d’animés' },
    { badge: 'B2', text: 'Lire mangas, presse et e-mails avec ~1 000+ kanji (JLPT N2)' },
    { badge: 'B2', text: 'Employer le Keigo formel en contexte professionnel' },
  ],
}

const FIVE_STEP_PATH: {
  step: number
  label: string
  level: CefrLevel
  hours: string
  tab: NavTab
}[] = [
  { step: 1, label: 'Kana (Hira & Kata)', level: 'A1', hours: '~28 h', tab: 'kana' },
  { step: 2, label: 'A1 Bases (Marugoto)', level: 'A1', hours: '~95 h', tab: 'curriculum' },
  { step: 3, label: 'A2 Quotidien (て・ない)', level: 'A2', hours: '~200 h', tab: 'curriculum' },
  { step: 4, label: 'B1 Autonomie (N3)', level: 'B1', hours: '~250 h', tab: 'curriculum' },
  { step: 5, label: 'B2 Maîtrise (N2)', level: 'B2', hours: '~400 h', tab: 'curriculum' },
]

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  activeAccount,
  lastSavedAt,
  onNavigate,
  onSelectLesson,
  onUpdateDailyGoal,
  onUpdateTargetLevel,
  onOpenPlacement,
  onOpenAccountModal,
  onImportProgress,
  onResetProgress,
  onNotify,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [showObjectives, setShowObjectives] = useState(false)
  const [showPlanner, setShowPlanner] = useState(false)
  const [showBackup, setShowBackup] = useState(false)

  const srsStats = getSrsStats(progress.srsCards)
  const nextLesson =
    LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ?? LESSONS[0]

  const totalCanDos = LESSONS.reduce((sum, l) => sum + l.canDo.length, 0)
  const checkedCanDos = progress.checkedCanDoIds.length

  const hoursPerDay = progress.dailyGoalMinutes / 60
  const cumulativeByPhase = ROADMAP_PHASES.reduce<
    { phase: (typeof ROADMAP_PHASES)[number]; cumHours: number; targetDate: string }[]
  >((acc, phase) => {
    const prev = acc.length > 0 ? acc[acc.length - 1].cumHours : 0
    const cumHours = prev + phase.estimatedHours
    const days = Math.ceil(cumHours / hoursPerDay)
    acc.push({ phase, cumHours, targetDate: addDaysToDateLabel(days) })
    return acc
  }, [])

  const hoursToB1 =
    cumulativeByPhase.find((p) => p.phase.level === 'B1')?.cumHours ?? 573
  const hoursToB2 =
    cumulativeByPhase[cumulativeByPhase.length - 1]?.cumHours ?? 973

  const calculatorTitle =
    progress.targetLevel === 'B1'
      ? `Plan d’étude vers B1 (~${hoursToB1} h)`
      : progress.targetLevel === 'B2'
        ? `Plan d’étude vers B2 (~${hoursToB2} h)`
        : `Plan d’étude vers B1 (~${hoursToB1} h) et B2 (~${hoursToB2} h)`

  const goalPct = Math.min(
    100,
    Math.round((progress.todayMinutes / Math.max(1, progress.dailyGoalMinutes)) * 100)
  )
  const lessonsPct = Math.round((progress.completedLessonIds.length / LESSONS.length) * 100)
  const kanaPct = Math.round((progress.masteredKanaIds.length / 92) * 100)
  const srsPct = srsStats.total > 0 ? Math.round((srsStats.matureCount / srsStats.total) * 100) : 0

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : ''
      const parsed = validateImportedProgress(text)
      if (!parsed) {
        onNotify('Fichier de sauvegarde invalide.')
        return
      }
      onImportProgress(parsed)
      onNotify('Progression importée avec succès !')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const targetOutcomes = OUTCOMES_BY_TARGET[progress.targetLevel]

  return (
    <div className="space-y-4">
      {/* 1. Primary Action Card */}
      <section className="surface-card bento-hero p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="hanko-seal px-2.5 py-0.5 text-xs">
              Cap {formatTargetGoal(progress.targetLevel)}
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[var(--bg-surface)]/80 text-[var(--indigo-aizome)] border border-[var(--border-subtle)]">
              {formatExamForTarget('ja', progress.targetLevel)}
            </span>
            <span className="text-xs font-medium text-[var(--text-ink-muted)]">
              Niveau actuel : {progress.currentLevel}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Apprendre le Japonais
          </h1>

          <p className="text-sm text-[var(--text-ink-muted)]">
            Prochaine étape :{' '}
            <strong className="text-[var(--text-ink)]">
              Leçon {nextLesson.number} ({nextLesson.level})
            </strong>{' '}
            — {nextLesson.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[var(--indigo-aizome)] text-white hover:opacity-95 transition-opacity cursor-pointer"
          >
            {progress.completedLessonIds.length > 0 ? 'Continuer' : 'Commencer'} : Leçon {nextLesson.number}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenPlacement}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[var(--indigo-aizome)]" />
            Test de niveau
          </button>
        </div>
      </section>

      {/* 2. 3 Essential Quick-Access Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate('kana')}
          className="surface-card p-4 text-left hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer space-y-2.5"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--text-ink-muted)]">
            <span>Labo Kana</span>
            <span className="kpi-value text-[var(--vermilion-hanko)]">{kanaPct}%</span>
          </div>
          <div className="text-lg font-extrabold kpi-value">
            {progress.masteredKanaIds.length} / 92 kana
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--vermilion-hanko)] rounded-full transition-all"
              style={{ width: `${kanaPct}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('curriculum')}
          className="surface-card p-4 text-left hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer space-y-2.5"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--text-ink-muted)]">
            <span>Parcours A1→B2</span>
            <span className="kpi-value text-[var(--indigo-aizome)]">{lessonsPct}%</span>
          </div>
          <div className="text-lg font-extrabold kpi-value">
            {progress.completedLessonIds.length} / {LESSONS.length} leçons
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--indigo-aizome)] rounded-full transition-all"
              style={{ width: `${lessonsPct}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('kanji')}
          className="surface-card p-4 text-left hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer space-y-2.5"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--text-ink-muted)]">
            <span>Révisions SM-2</span>
            <span className="kpi-value text-[var(--yuzu-due)]">
              {srsStats.dueCount} à revoir
            </span>
          </div>
          <div className="text-lg font-extrabold kpi-value">
            {srsStats.matureCount} / {srsStats.total} maîtrisées
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--yuzu-due)] rounded-full transition-all"
              style={{ width: `${srsPct}%` }}
            />
          </div>
        </button>
      </section>

      {/* 3. Quiet Single-Line Summary */}
      <section className="surface-muted px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-ink-muted)]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 kpi-value">
          <span>
            Aujourd’hui : <strong className="text-[var(--text-ink)]">{progress.todayMinutes}/{progress.dailyGoalMinutes} min</strong> ({goalPct}%)
          </span>
          <span>·</span>
          <span>Série {progress.streakDays} j</span>
          <span>·</span>
          <span>{progress.xp} XP</span>
          <span>·</span>
          <span>Can-do {checkedCanDos}/{totalCanDos}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('minato')}
            className="inline-flex items-center gap-1 font-semibold text-[var(--indigo-aizome)] hover:underline cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            119 cours Minato
          </button>
          <button
            type="button"
            onClick={onOpenAccountModal}
            className="font-semibold text-[var(--text-ink)] hover:underline cursor-pointer"
          >
            {activeAccount
              ? `Compte : ${activeAccount.username}${lastSavedAt ? ` · ${lastSavedAt}` : ''}`
              : 'Sauvegarder mon compte'}
          </button>
        </div>
      </section>

      {/* 4. Secondary Details Collapsed by Default */}
      <div className="space-y-2.5 pt-1">
        {/* Accordion 1: Objectifs & étapes */}
        <section className="surface-card overflow-hidden">
          <button
            type="button"
            onClick={() => setShowObjectives((v) => !v)}
            aria-expanded={showObjectives}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-surface-muted)]/60 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <Target className="w-4 h-4 text-[var(--indigo-aizome)]" />
              Objectifs & étapes A1 → {formatTargetGoal(progress.targetLevel)}
            </span>
            {showObjectives ? (
              <ChevronUp className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            )}
          </button>

          {showObjectives && (
            <div className="px-5 pb-5 pt-2 border-t border-[var(--border-subtle)] space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                {targetOutcomes.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)] shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      {item.badge && (
                        <span className="inline-block mr-1.5 px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
                          {item.badge}
                        </span>
                      )}
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {FIVE_STEP_PATH.map((st) => {
                  const isGoal = isLevelTargeted(st.level, progress.targetLevel)
                  const isOptional = isLevelOptionalForTarget(st.level, progress.targetLevel)
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => onNavigate(st.tab)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        isOptional ? 'opacity-60' : ''
                      } ${
                        isGoal
                          ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/60'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--indigo-aizome)]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[var(--indigo-aizome)]">Étape {st.step}</span>
                        <span className="text-[var(--text-ink-muted)] kpi-value">
                          {isGoal ? 'Cible' : isOptional ? 'Optionnel' : st.hours}
                        </span>
                      </div>
                      <div className="text-xs font-bold mt-1">{st.label}</div>
                    </button>
                  )
                })}
              </div>

              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold flex items-center gap-1.5 text-[var(--text-ink-muted)]">
                  <Layers className="w-3.5 h-3.5 text-[var(--matcha-ok)]" />
                  Détail Can-do par niveau CECRL
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => {
                    const lvlLessons = LESSONS.filter((l) => l.level === lvl)
                    const lvlTotal = lvlLessons.reduce((s, l) => s + l.canDo.length, 0)
                    const lvlDone = lvlLessons.reduce(
                      (s, l) =>
                        s +
                        l.canDo.filter((cd) => progress.checkedCanDoIds.includes(cd.id)).length,
                      0
                    )
                    const pct = lvlTotal > 0 ? Math.round((lvlDone / lvlTotal) * 100) : 0
                    return (
                      <div key={lvl} className="surface-muted p-2.5 space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{lvl}</span>
                          <span className="text-[var(--text-ink-muted)] kpi-value">
                            {lvlDone}/{lvlTotal}
                          </span>
                        </div>
                        <div className="h-1 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--indigo-aizome)] rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Accordion 2: Plan d'étude & Calculateur d'heures */}
        <section className="surface-card overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPlanner((v) => !v)}
            aria-expanded={showPlanner}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-surface-muted)]/60 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <Calendar className="w-4 h-4 text-[var(--indigo-aizome)]" />
              {calculatorTitle}
            </span>
            {showPlanner ? (
              <ChevronUp className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            )}
          </button>

          {showPlanner && (
            <div className="px-5 pb-5 pt-2 border-t border-[var(--border-subtle)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[var(--text-ink-muted)]">
                  Jalons calculés selon les volumes horaires Minato et CECR
                </span>
                <div className="segmented-control" role="group" aria-label="Objectif du calculateur">
                  {TARGET_LEVEL_OPTIONS.map((opt) => {
                    const active = progress.targetLevel === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onUpdateTargetLevel(opt.value)}
                        aria-pressed={active}
                        className={`segmented-pill ${active ? 'segmented-pill-active' : ''}`}
                      >
                        {opt.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="surface-muted p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>Rythme quotidien :</span>
                  <span className="text-[var(--indigo-aizome)] font-extrabold kpi-value">
                    {progress.dailyGoalMinutes} min / jour ({hoursPerDay.toFixed(2)} h/j)
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={120}
                  step={15}
                  value={progress.dailyGoalMinutes}
                  onChange={(e) => onUpdateDailyGoal(Number(e.target.value))}
                  className="w-full accent-[var(--indigo-aizome)] cursor-pointer"
                  aria-label="Objectif quotidien en minutes"
                />
                <div className="flex justify-between text-[11px] text-[var(--text-ink-muted)]">
                  <span>30 min/j</span>
                  <span>60 min/j</span>
                  <span>90 min/j</span>
                  <span>120 min/j</span>
                </div>
              </div>

              <div className="space-y-2">
                {cumulativeByPhase.map(({ phase, cumHours, targetDate }) => {
                  const isTarget = isLevelTargeted(phase.level, progress.targetLevel)
                  const isOptional = isLevelOptionalForTarget(phase.level, progress.targetLevel)
                  return (
                    <div
                      key={phase.id}
                      className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        isOptional ? 'opacity-60' : ''
                      } ${
                        isTarget
                          ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/50'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap text-xs font-bold">
                          <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)]">
                            Phase {phase.phaseNumber} · {phase.level}
                          </span>
                          <span>{phase.title}</span>
                        </div>
                        <div className="text-xs text-[var(--text-ink-muted)] mt-0.5">
                          +{phase.estimatedHours} h ({phase.jlptEquiv}) · {phase.studioCoverage}
                        </div>
                      </div>
                      <div className="sm:text-right text-xs shrink-0">
                        <div className="font-bold text-[var(--indigo-aizome)]">{targetDate}</div>
                        <div className="text-[11px] text-[var(--text-ink-muted)] kpi-value">
                          {cumHours} h cumulées
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </section>

        {/* Accordion 3: Sauvegarde JSON & Réinitialisation */}
        <section className="surface-card overflow-hidden">
          <button
            type="button"
            onClick={() => setShowBackup((v) => !v)}
            aria-expanded={showBackup}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-surface-muted)]/60 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <Download className="w-4 h-4 text-[var(--text-ink-muted)]" />
              Sauvegarde JSON & réinitialisation
            </span>
            {showBackup ? (
              <ChevronUp className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
            )}
          </button>

          {showBackup && (
            <div className="px-5 pb-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[var(--text-ink-muted)]">
                Exportez ou importez votre progression complète (5 langues) au format JSON.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => downloadProgressBackup(progress, activeAccount?.username)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exporter JSON
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Importer JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] text-[var(--vermilion-hanko)] hover:bg-[var(--vermilion-soft)] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Réinitialiser
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress()
                        setConfirmReset(false)
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[var(--vermilion-hanko)] text-white cursor-pointer"
                    >
                      Confirmer RAZ
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-[var(--border-subtle)] cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
