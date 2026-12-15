import React, { useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Flame,
  Globe,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  UserPlus,
} from 'lucide-react'
import { LESSONS } from '../data/lessonsData'
import { ROADMAP_PHASES } from '../data/minatoEcosystem'
import { STUDY_LANGUAGE_META, WORLD_LANGUAGES_LIST } from '../data/worldLanguagesData'
import type {
  CefrLevel,
  NavTab,
  StudyLanguage,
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
  formatTargetGoalShort,
  isLevelOptionalForTarget,
  isLevelTargeted,
} from '../utils/targetGoal'

interface DashboardViewProps {
  progress: UserProgress
  activeAccount: UserAccount | null
  lastSavedAt: string | null
  onNavigate: (tab: NavTab) => void
  onSelectLanguage: (lang: StudyLanguage) => void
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
  onSelectLanguage,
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
  const [showOutcomes, setShowOutcomes] = useState(true)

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
      ? `Calculateur vers B1 (~${hoursToB1} h)`
      : progress.targetLevel === 'B2'
        ? `Calculateur vers B2 (~${hoursToB2} h)`
        : `Calculateur vers B1 (~${hoursToB1} h) et B2 (~${hoursToB2} h)`

  const goalPct = Math.min(
    100,
    Math.round((progress.todayMinutes / Math.max(1, progress.dailyGoalMinutes)) * 100)
  )
  const lessonsPct = Math.round((progress.completedLessonIds.length / LESSONS.length) * 100)
  const kanaPct = Math.round((progress.masteredKanaIds.length / 92) * 100)
  const srsPct = srsStats.total > 0 ? Math.round((srsStats.matureCount / srsStats.total) * 100) : 0
  const canDoPct = totalCanDos > 0 ? Math.round((checkedCanDos / totalCanDos) * 100) : 0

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
    <div className="space-y-5">
      {/* Row 1: Asymmetric Bento Hero (8 cols Hero + 4 cols Today Focus) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Hero Bento Tile */}
        <div className="lg:col-span-8 surface-card bento-hero p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="hanko-seal px-2.5 py-0.5 text-xs">
                Cap {formatTargetGoal(progress.targetLevel)}
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[var(--bg-surface)]/80 text-[var(--indigo-aizome)] border border-[var(--border-subtle)]">
                {formatExamForTarget('ja', progress.targetLevel)}
              </span>
              <span className="text-xs font-medium text-[var(--text-ink-muted)]">
                Minato JF + Cursus francophone
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Apprendre le Japonais — Objectif {formatTargetGoal(progress.targetLevel)}
            </h1>

            <p className="text-sm text-[var(--text-ink-muted)] leading-relaxed max-w-2xl">
              Parcours structuré de zéro jusqu’{progress.targetLevel === 'B1_B2' ? 'aux niveaux B1 et B2' : `au niveau ${progress.targetLevel}`}, combinant les cours officiels{' '}
              <strong>minato-jf.jp</strong> et notre progression francophone vers{' '}
              <strong>{formatExamForTarget('ja', progress.targetLevel)}</strong>.
            </p>

            {/* Explicit 3-choice Target Selector */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-xs font-bold text-[var(--text-ink-muted)]">
                Choisir votre objectif :
              </span>
              <div
                className="segmented-control"
                role="group"
                aria-label="Choisir entre B1, B2 ou les deux"
              >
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
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Tinted Outcomes Block (Progressive Disclosure) */}
          <div className="rounded-xl bg-[var(--bg-surface)]/75 p-3.5 space-y-2 border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setShowOutcomes((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[var(--indigo-aizome)] cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Target className="w-4 h-4" />
                Votre objectif {formatTargetGoal(progress.targetLevel)} en pratique
              </span>
              {showOutcomes ? (
                <ChevronUp className="w-4 h-4 text-[var(--text-ink-muted)]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--text-ink-muted)]" />
              )}
            </button>

            {showOutcomes && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs sm:text-sm">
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
            )}
          </div>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[var(--indigo-aizome)] text-white hover:opacity-95 transition-opacity cursor-pointer"
            >
              Continuer : Leçon {nextLesson.number}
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
        </div>

        {/* Right Focus Tile: Session du jour */}
        <div className="lg:col-span-4 surface-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-ink-muted)] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[var(--vermilion-hanko)]" />
                Session du jour
              </span>
              <span className="text-xs font-bold text-[var(--vermilion-hanko)] kpi-value">
                {goalPct}%
              </span>
            </div>

            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold kpi-value">
                  {progress.todayMinutes}
                </span>
                <span className="text-xs font-semibold text-[var(--text-ink-muted)]">
                  / {progress.dailyGoalMinutes} min
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                <div
                  className="h-full bg-[var(--vermilion-hanko)] rounded-full transition-all"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="surface-muted p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-ink-muted)]">Révisions SM-2</span>
              <span className="font-bold kpi-value text-[var(--yuzu-due)]">
                {srsStats.dueCount} due{srsStats.dueCount > 1 ? 's' : ''} · {srsStats.total} actives
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('kanji')}
              className="w-full py-2 px-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--indigo-aizome)] hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer flex items-center justify-between"
            >
              <span>
                {srsStats.dueCount > 0 ? 'Réviser maintenant' : 'Ajouter des kanji / mots'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5 pt-1 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-ink-muted)]">
                Série : <strong className="text-[var(--text-ink)] kpi-value">{progress.streakDays} j</strong>
              </span>
              <span className="font-bold text-[var(--indigo-aizome)] kpi-value">
                {progress.xp} XP · {progress.totalMinutes} min
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenAccountModal}
              className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                activeAccount
                  ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                  : 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] hover:opacity-90'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                {activeAccount ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                ) : (
                  <UserPlus className="w-4 h-4 shrink-0" />
                )}
                <span className="truncate">
                  {activeAccount
                    ? `Sauvegardé (${activeAccount.username}${lastSavedAt ? ` · ${lastSavedAt}` : ''})`
                    : 'Créer un compte · Sauvegarder'}
                </span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* Row 2: 4 KPI Bento Cards (Miller's Law) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card p-4 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Leçons validées
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold kpi-value">
              {progress.completedLessonIds.length}
            </span>
            <span className="text-xs text-[var(--text-ink-muted)]">/ {LESSONS.length} leçons</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--indigo-aizome)] rounded-full transition-all"
              style={{ width: `${lessonsPct}%` }}
            />
          </div>
        </div>

        <div className="surface-card p-4 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Kana maîtrisés
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold kpi-value">
              {progress.masteredKanaIds.length}
            </span>
            <span className="text-xs text-[var(--text-ink-muted)]">/ 92 kana</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--vermilion-hanko)] rounded-full transition-all"
              style={{ width: `${kanaPct}%` }}
            />
          </div>
        </div>

        <div className="surface-card p-4 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Cartes SRS maîtrisées
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold kpi-value">{srsStats.matureCount}</span>
            <span className="text-xs text-[var(--text-ink-muted)]">
              / {srsStats.total} actives ({srsStats.dueCount} dues)
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--yuzu-due)] rounded-full transition-all"
              style={{ width: `${srsPct}%` }}
            />
          </div>
        </div>

        <div className="surface-card p-4 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Objectifs Can-do
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold kpi-value">{checkedCanDos}</span>
            <span className="text-xs text-[var(--text-ink-muted)]">/ {totalCanDos} validés</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--matcha-ok)] rounded-full transition-all"
              style={{ width: `${canDoPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Row 3: 5-step Connected Progression Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {FIVE_STEP_PATH.map((st) => {
          const isCurrent = progress.currentLevel === st.level
          const isGoal = isLevelTargeted(st.level, progress.targetLevel)
          const isOptional = isLevelOptionalForTarget(st.level, progress.targetLevel)
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => onNavigate(st.tab)}
              className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                isOptional ? 'opacity-60' : ''
              } ${
                isGoal
                  ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70 shadow-xs'
                  : isCurrent
                    ? 'border-[var(--vermilion-hanko)]/60 bg-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--indigo-aizome)]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                <span className="text-[var(--indigo-aizome)]">Étape {st.step}</span>
                {isGoal ? (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[var(--indigo-aizome)] text-white">
                    Objectif
                  </span>
                ) : isOptional ? (
                  <span className="text-[10px] font-semibold text-[var(--text-ink-muted)]">
                    Optionnel
                  </span>
                ) : (
                  <span className="text-[var(--text-ink-muted)] kpi-value">{st.hours}</span>
                )}
              </div>
              <div className="text-xs font-bold mt-1.5 leading-snug">{st.label}</div>
            </button>
          )
        })}
      </section>

      {/* Row 4: Split Bento (Left 5 cols Priorities & Languages / Right 7 cols Roadmap Calculator) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-5">
          {/* Card: Priorités du jour */}
          <section className="surface-card p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--indigo-aizome)]" />
                Priorités du jour
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('minato')}
                className="text-xs font-semibold text-[var(--indigo-aizome)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                119 cours Minato
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('kana')}
                className="w-full text-left surface-muted p-3.5 hover:border-[var(--indigo-aizome)]/40 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-bold text-[var(--vermilion-hanko)]">
                    1 · Échauffement Kana (5–10 min)
                  </div>
                  <div className="text-sm font-semibold mt-0.5">
                    {progress.masteredKanaIds.length < 92
                      ? `Prochains kana (${progress.masteredKanaIds.length}/92)`
                      : '92 kana acquis — révision rapide'}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id)}
                className="w-full text-left surface-muted p-3.5 hover:border-[var(--indigo-aizome)]/40 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-bold text-[var(--indigo-aizome)]">
                    2 · Leçon guidée ({nextLesson.level})
                  </div>
                  <div className="text-sm font-semibold mt-0.5">
                    Leçon {nextLesson.number} : {nextLesson.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('kanji')}
                className="w-full text-left surface-muted p-3.5 hover:border-[var(--indigo-aizome)]/40 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-bold text-[var(--yuzu-due)]">
                    3 · Mémoire espacée SM-2
                  </div>
                  <div className="text-sm font-semibold mt-0.5">
                    {srsStats.dueCount > 0
                      ? `${srsStats.dueCount} carte(s) à réviser maintenant`
                      : 'Ajouter du vocabulaire ou des kanji'}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0" />
              </button>
            </div>
          </section>

          {/* Card: Autres langues (même compte) */}
          <section className="surface-card p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Globe className="w-4 h-4 text-[var(--indigo-aizome)]" />
                Autres langues (même compte)
              </h2>
              <span className="text-[11px] font-semibold text-[var(--text-ink-muted)]">
                Sync unifiée
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {WORLD_LANGUAGES_LIST.map((pack) => {
                const wp = progress.worldLanguages[pack.id]
                const meta = STUDY_LANGUAGE_META[pack.id]
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onSelectLanguage(pack.id)}
                    className="surface-muted p-3 text-left hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex items-center gap-2 font-bold text-sm truncate">
                        <span
                          className="w-6 h-6 rounded-md text-xs font-extrabold inline-flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] shrink-0"
                          style={{ color: meta.accentHex }}
                        >
                          {meta.scriptMonogram}
                        </span>
                        <span className="truncate">{pack.nameFr}</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-ink-muted)] kpi-value">
                      <span>Cap {formatTargetGoalShort(wp.targetLevel)}</span>
                      <span className="font-bold text-[var(--indigo-aizome)]">
                        {wp.completedLessonIds.length}/{pack.lessons.length}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Card: Can-do breakdown */}
          <section className="surface-card p-5 space-y-3">
            <h2 className="text-sm font-bold flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--matcha-ok)]" />
              Progression Can-do par niveau
            </h2>
            <div className="space-y-2.5">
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
                const targeted = isLevelTargeted(lvl, progress.targetLevel)
                return (
                  <div key={lvl} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="flex items-center gap-1.5">
                        Niveau {lvl}
                        {targeted && (
                          <span className="text-[10px] font-bold text-[var(--indigo-aizome)]">
                            · Cible
                          </span>
                        )}
                      </span>
                      <span className="text-[var(--text-ink-muted)] kpi-value">
                        {lvlDone} / {lvlTotal} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--indigo-aizome)] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        {/* Right 7 cols: Dynamic Roadmap Calculator */}
        <div className="lg:col-span-7 space-y-5">
          <section className="surface-card p-5 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--indigo-aizome)]" />
                  {calculatorTitle}
                </h2>
                <p className="text-xs text-[var(--text-ink-muted)] mt-0.5">
                  Jalons calculés selon les volumes horaires officiels Minato et CECR
                </p>
              </div>

              <div
                className="segmented-control"
                role="group"
                aria-label="Objectif du calculateur"
              >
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
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Votre rythme quotidien :</span>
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
                <span>30 min/j (Régulier)</span>
                <span>60 min/j (Soutenu)</span>
                <span>90 min/j (Intensif)</span>
                <span>120 min/j (Immersion)</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {cumulativeByPhase.map(({ phase, cumHours, targetDate }) => {
                const isTarget = isLevelTargeted(phase.level, progress.targetLevel)
                const isOptional = isLevelOptionalForTarget(phase.level, progress.targetLevel)
                return (
                  <div
                    key={phase.id}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-opacity ${
                      isOptional ? 'opacity-60' : ''
                    } ${
                      isTarget
                        ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/50'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--bg-surface-muted)]">
                          Phase {phase.phaseNumber} · {phase.level}
                        </span>
                        <span className="text-sm font-bold">{phase.title}</span>
                        {isTarget && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[var(--indigo-aizome)] text-white">
                            Objectif
                          </span>
                        )}
                        {isOptional && (
                          <span className="text-[10px] font-semibold text-[var(--text-ink-muted)]">
                            Optionnel
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[var(--text-ink-muted)]">
                        +{phase.estimatedHours} h ({phase.jlptEquiv}) · {phase.studioCoverage}
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                        {targetDate}
                      </div>
                      <div className="text-[11px] text-[var(--text-ink-muted)] kpi-value">
                        {cumHours} h cumulées
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Row 5: Quiet Utility Backup Strip */}
          <section className="surface-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold">Sauvegarde locale & portabilité</h3>
              <p className="text-xs text-[var(--text-ink-muted)]">
                Exportez ou importez votre progression complète (5 langues) en JSON.
              </p>
            </div>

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
          </section>
        </div>
      </div>
    </div>
  )
}
