import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Flame,
  Headphones,
  Info,
  Layers,
  ListChecks,
  Pause,
  PenTool,
  Play,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  UserPlus,
  Volume2,
} from 'lucide-react'
import { DrawingCanvas } from '../components/DrawingCanvas'
import { STUDY_LANGUAGE_META } from '../data/worldLanguagesData'
import type {
  AppSettings,
  NavTab,
  SrsQuality,
  TargetLevel,
  UserAccount,
  UserProgress,
  WorldLangProgress,
  WorldLanguageCoursePack,
  WorldLanguageId,
} from '../types'
import { playTextSequence, speakText, stopSpeaking } from '../utils/speech'
import { getSrsStats, isDue, previewIntervals } from '../utils/srs'
import {
  TARGET_LEVEL_OPTIONS,
  formatExamForTarget,
  formatTargetGoal,
  isLevelOptionalForTarget,
  isLevelTargeted,
} from '../utils/targetGoal'

interface WorldLanguageWorkspaceProps {
  pack: WorldLanguageCoursePack
  activeTab: NavTab
  onNavigate: (tab: NavTab) => void
  progress: UserProgress
  langProgress: WorldLangProgress
  settings: AppSettings
  activeAccount: UserAccount | null
  onOpenAccountModal: () => void
  onToggleScriptMastered: (langId: WorldLanguageId, scriptId: string) => void
  onToggleCanDo: (langId: WorldLanguageId, canDoId: string) => void
  onCompleteLessonQuiz: (langId: WorldLanguageId, lessonId: string, pct: number) => void
  onCompleteReading: (langId: WorldLanguageId, readingId: string) => void
  onAddVocabToSrs: (langId: WorldLanguageId, vocabId: string, label: string) => void
  onReviewSrsCard: (langId: WorldLanguageId, cardId: string, quality: SrsQuality) => void
  onUpdateTargetLevel: (langId: WorldLanguageId, level: TargetLevel) => void
  onUpdateDailyGoal: (minutes: number) => void
  onRecordPractice: (minutes: number, xp: number) => void
}

export const WorldLanguageWorkspace: React.FC<WorldLanguageWorkspaceProps> = ({
  pack,
  activeTab,
  onNavigate,
  progress,
  langProgress,
  settings,
  activeAccount,
  onOpenAccountModal,
  onToggleScriptMastered,
  onToggleCanDo,
  onCompleteLessonQuiz,
  onCompleteReading,
  onAddVocabToSrs,
  onReviewSrsCard,
  onUpdateTargetLevel,
  onUpdateDailyGoal,
  onRecordPractice,
}) => {
  // Script state
  const [selectedScriptId, setSelectedScriptId] = useState(pack.scriptItems[0].id)
  const [scriptQcmIdx, setScriptQcmIdx] = useState(0)
  const [scriptPicked, setScriptPicked] = useState<string | null>(null)

  // Curriculum state
  const [selectedLessonId, setSelectedLessonId] = useState(pack.lessons[0].id)
  const [lessonSubTab, setLessonSubTab] = useState<'cando' | 'dialogue' | 'grammar' | 'quiz'>('cando')
  const [playingDialogueIdx, setPlayingDialogueIdx] = useState(-1)
  const [isDialoguePlaying, setIsDialoguePlaying] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  // SRS state
  const [srsSubTab, setSrsSubTab] = useState<'review' | 'vocab'>('review')
  const [flipped, setFlipped] = useState(false)

  // Immersion state
  const [selectedReadingId, setSelectedReadingId] = useState(pack.readings[0].id)
  const [showTransFr, setShowTransFr] = useState(false)
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({})
  const [readingSubmitted, setReadingSubmitted] = useState(false)
  const [showOutcomes, setShowOutcomes] = useState(true)

  const langMeta = STUDY_LANGUAGE_META[pack.id]
  const hoursToB1 = useMemo(
    () =>
      pack.roadmapPhases
        .filter((p) => p.level !== 'B2')
        .reduce((sum, p) => sum + p.hours, 0),
    [pack.roadmapPhases]
  )
  const hoursToB2 = pack.totalHoursToB2
  const activeTargetHours = langProgress.targetLevel === 'B1' ? hoursToB1 : hoursToB2
  const activeExamLabel = formatExamForTarget(pack.id, langProgress.targetLevel)
  const targetLabel = formatTargetGoal(langProgress.targetLevel)

  useEffect(() => {
    stopSpeaking()
    setSelectedScriptId(pack.scriptItems[0].id)
    setScriptQcmIdx(0)
    setScriptPicked(null)
    setSelectedLessonId(pack.lessons[0].id)
    setLessonSubTab('cando')
    setPlayingDialogueIdx(-1)
    setIsDialoguePlaying(false)
    setQuizAnswers({})
    setQuizSubmitted(false)
    setFlipped(false)
    setSelectedReadingId(pack.readings[0].id)
    setReadingAnswers({})
    setReadingSubmitted(false)
  }, [pack.id, pack.lessons, pack.readings, pack.scriptItems])

  useEffect(() => {
    setQuizAnswers({})
    setQuizSubmitted(false)
    stopSpeaking()
    setIsDialoguePlaying(false)
    setPlayingDialogueIdx(-1)
  }, [selectedLessonId])

  useEffect(() => () => stopSpeaking(), [])

  const currentScript =
    pack.scriptItems.find((s) => s.id === selectedScriptId) ?? pack.scriptItems[0]
  const currentLesson =
    pack.lessons.find((l) => l.id === selectedLessonId) ?? pack.lessons[0]
  const currentReading =
    pack.readings.find((r) => r.id === selectedReadingId) ?? pack.readings[0]

  const vocabMap = useMemo(() => {
    const m: Record<string, (typeof pack.vocab)[number]> = {}
    for (const v of pack.vocab) m[v.id] = v
    return m
  }, [pack.vocab])

  const srsStats = getSrsStats(langProgress.srsCards)
  const dueCards = useMemo(() => {
    const now = Date.now()
    return Object.values(langProgress.srsCards)
      .filter((st) => isDue(st, now) && Boolean(vocabMap[st.id]))
      .map((st) => ({ state: st, item: vocabMap[st.id] }))
      .sort((a, b) => a.state.dueDate - b.state.dueDate)
  }, [langProgress.srsCards, vocabMap])

  // Script QCM choices
  const scriptQcmChoices = useMemo(() => {
    const target = pack.scriptItems[scriptQcmIdx % pack.scriptItems.length]
    const others = pack.scriptItems
      .filter((s) => s.id !== target.id)
      .slice(0, 3)
    const opts = [target, ...others].sort((a, b) => a.id.localeCompare(b.id))
    return { target, opts }
  }, [pack.scriptItems, scriptQcmIdx])

  const hoursPerDay = progress.dailyGoalMinutes / 60

  // ===================== 1. DASHBOARD =====================
  if (activeTab === 'dashboard') {
    const totalCanDo = pack.lessons.reduce((s, l) => s + l.canDo.length, 0)
    const nextLesson =
      pack.lessons.find((l) => !langProgress.completedLessonIds.includes(l.id)) ??
      pack.lessons[0]
    const goalPct = Math.min(
      100,
      Math.round((progress.todayMinutes / Math.max(1, progress.dailyGoalMinutes)) * 100)
    )
    const scriptPct = Math.round(
      (langProgress.masteredScriptIds.length / Math.max(1, pack.scriptItems.length)) * 100
    )
    const lessonPct = Math.round(
      (langProgress.completedLessonIds.length / Math.max(1, pack.lessons.length)) * 100
    )
    const srsPct =
      srsStats.total > 0 ? Math.round((srsStats.matureCount / srsStats.total) * 100) : 0
    const canDoPct =
      totalCanDo > 0 ? Math.round((langProgress.checkedCanDoIds.length / totalCanDo) * 100) : 0
    const calculatorHeading =
      langProgress.targetLevel === 'B1'
        ? `Calendrier vers B1 (~${hoursToB1} h)`
        : langProgress.targetLevel === 'B2'
          ? `Calendrier vers B2 (~${hoursToB2} h)`
          : `Calendrier vers B1 (~${hoursToB1} h) et B2 (~${hoursToB2} h)`

    return (
      <div className="space-y-5">
        {/* Row 1: Asymmetric Bento Hero (8 cols Hero + 4 cols Today Focus) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 surface-card bento-hero p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="hanko-seal px-2.5 py-0.5 text-xs gap-1.5"
                  style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
                >
                  <span>{langMeta.scriptMonogram}</span>
                  <span>
                    {pack.nameFr} · Cap {targetLabel}
                  </span>
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[var(--bg-surface)]/80 text-[var(--indigo-aizome)] border border-[var(--border-subtle)]">
                  {activeExamLabel}
                </span>
                <span className="text-xs font-medium text-[var(--text-ink-muted)]">
                  {pack.officialPlatform.name}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {pack.id === 'es' ? 'Apprendre l’Espagnol' : `Apprendre le ${pack.nameFr}`} ({pack.nativeName}) — Objectif {targetLabel}
              </h1>

              <p className="text-sm text-[var(--text-ink-muted)] leading-relaxed max-w-2xl">
                {pack.objectiveSummaryFr}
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
                    const active = langProgress.targetLevel === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onUpdateTargetLevel(pack.id, opt.value)}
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
                  Votre objectif {targetLabel} en {pack.nameFr}
                </span>
                {showOutcomes ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-ink-muted)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-ink-muted)]" />
                )}
              </button>

              {showOutcomes && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs sm:text-sm">
                  {pack.concreteOutcomes.map((out, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)] shrink-0 mt-0.5" />
                      <span className="leading-snug">{out}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedLessonId(nextLesson.id)
                  onNavigate('curriculum')
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer"
              >
                Commencer : {nextLesson.level} · Leçon {nextLesson.number}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kana')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-semibold hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer"
              >
                {pack.scriptTabTitle}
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
                    / {progress.dailyGoalMinutes} min (partagé)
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
                <span className="font-semibold text-[var(--text-ink-muted)]">
                  SM-2 {pack.nameFr}
                </span>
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
                  {srsStats.dueCount > 0 ? 'Réviser maintenant' : 'Ajouter du vocabulaire'}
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
                  {progress.xp} XP · 5 langues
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
                      ? `Sauvegardé (${activeAccount.username})`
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
              Écriture / Sons
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold kpi-value">
                {langProgress.masteredScriptIds.length}
              </span>
              <span className="text-xs text-[var(--text-ink-muted)]">
                / {pack.scriptItems.length} acquis
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
              <div
                className="h-full bg-[var(--vermilion-hanko)] rounded-full transition-all"
                style={{ width: `${scriptPct}%` }}
              />
            </div>
          </div>

          <div className="surface-card p-4 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Leçons A1→B2
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold kpi-value">
                {langProgress.completedLessonIds.length}
              </span>
              <span className="text-xs text-[var(--text-ink-muted)]">
                / {pack.lessons.length} validées
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
              <div
                className="h-full bg-[var(--indigo-aizome)] rounded-full transition-all"
                style={{ width: `${lessonPct}%` }}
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
              <span className="text-2xl font-extrabold kpi-value">
                {langProgress.checkedCanDoIds.length}
              </span>
              <span className="text-xs text-[var(--text-ink-muted)]">
                / {totalCanDo} validés
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
              <div
                className="h-full bg-[var(--matcha-ok)] rounded-full transition-all"
                style={{ width: `${canDoPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Row 3: 4-stage Connected Progression Stepper */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {pack.roadmapPhases.map((rp) => {
            const lessonForLevel = pack.lessons.find((l) => l.level === rp.level)
            const isDone =
              lessonForLevel && langProgress.completedLessonIds.includes(lessonForLevel.id)
            const isGoal = isLevelTargeted(rp.level, langProgress.targetLevel)
            const isOptional = isLevelOptionalForTarget(rp.level, langProgress.targetLevel)
            return (
              <button
                key={rp.phase}
                type="button"
                onClick={() => {
                  if (lessonForLevel) setSelectedLessonId(lessonForLevel.id)
                  onNavigate('curriculum')
                }}
                className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                  isOptional ? 'opacity-60' : ''
                } ${
                  isDone
                    ? 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)]/50'
                    : isGoal
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70 shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--indigo-aizome)]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-bold">
                  <span className="text-[var(--indigo-aizome)]">
                    {rp.phase}. {rp.level}
                  </span>
                  {isGoal ? (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[var(--indigo-aizome)] text-white">
                      Objectif
                    </span>
                  ) : isOptional ? (
                    <span className="text-[10px] font-semibold text-[var(--text-ink-muted)]">
                      Optionnel
                    </span>
                  ) : (
                    <span className="text-[var(--text-ink-muted)] kpi-value">~{rp.hours}h</span>
                  )}
                </div>
                <div className="font-bold text-xs sm:text-sm mt-1.5 leading-snug">{rp.title}</div>
              </button>
            )
          })}
        </section>

        {/* Row 4: Minato transparency & roadmap calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[var(--indigo-aizome)]" />
                {calculatorHeading}
              </h2>
              <div
                className="segmented-control"
                role="group"
                aria-label="Objectif du calendrier"
              >
                {TARGET_LEVEL_OPTIONS.map((opt) => {
                  const active = langProgress.targetLevel === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onUpdateTargetLevel(pack.id, opt.value)}
                      aria-pressed={active}
                      className={`segmented-pill ${active ? 'segmented-pill-active' : ''}`}
                    >
                      {opt.shortLabel}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="surface-muted p-4 space-y-2.5">
              <div className="flex justify-between text-xs font-semibold">
                <span>Rythme quotidien partagé :</span>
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
                aria-label="Rythme quotidien partagé en minutes"
              />
              <div className="text-xs text-[var(--text-ink-muted)] leading-relaxed">
                {langProgress.targetLevel === 'B1_B2' ? (
                  <>
                    À ce rythme : <strong>B1 (~{hoursToB1} h)</strong> en{' '}
                    <strong className="kpi-value">
                      {Math.ceil(hoursToB1 / hoursPerDay)} jours
                    </strong>{' '}
                    ({Math.round(hoursToB1 / hoursPerDay / 30)} mois), puis{' '}
                    <strong>B2 (~{hoursToB2} h)</strong> en{' '}
                    <strong className="kpi-value">
                      {Math.ceil(hoursToB2 / hoursPerDay)} jours
                    </strong>{' '}
                    ({Math.round(hoursToB2 / hoursPerDay / 30)} mois).
                  </>
                ) : (
                  <>
                    À ce rythme, vous atteignez{' '}
                    <strong>
                      {targetLabel} (~{activeTargetHours} h)
                    </strong>{' '}
                    en{' '}
                    <strong className="kpi-value">
                      {Math.ceil(activeTargetHours / hoursPerDay)} jours
                    </strong>{' '}
                    ({Math.round(activeTargetHours / hoursPerDay / 30)} mois).
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-card p-5 space-y-3">
            <h2 className="text-base font-bold flex items-center gap-2">
              <Info className="w-4 h-4 text-[var(--indigo-aizome)]" />
              Source officielle & lien avec Minato
            </h2>
            <p className="text-xs text-[var(--text-ink-muted)] leading-relaxed">
              {pack.minatoAvailabilityNote}
            </p>
            <a
              href={pack.officialPlatform.url}
              target="_blank"
              rel="noreferrer"
              className="surface-muted p-3.5 flex items-center justify-between gap-3 hover:border-[var(--indigo-aizome)]/40 transition-colors"
            >
              <div>
                <div className="font-bold text-sm">{pack.officialPlatform.name}</div>
                <div className="text-xs text-[var(--text-ink-muted)]">
                  {pack.officialPlatform.org}
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--indigo-aizome)] shrink-0" />
            </a>
          </div>
        </div>
      </div>
    )
  }

  // ===================== 2. SCRIPT / PHONETICS (kana tab) =====================
  if (activeTab === 'kana') {
    const mastered = langProgress.masteredScriptIds.includes(currentScript.id)
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2.5">
              <span
                className="hanko-seal w-8 h-8 text-sm shrink-0"
                style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
              >
                {langMeta.scriptMonogram}
              </span>
              <span>
                {pack.nameFr} · {pack.scriptTabTitle}
              </span>
            </h1>
            <p className="text-sm text-[var(--text-ink-muted)]">{pack.scriptIntroFr}</p>
          </div>
          <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--matcha-soft)] text-[var(--matcha-ok)]">
            Acquis : {langProgress.masteredScriptIds.length} / {pack.scriptItems.length}
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 surface-card p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {pack.scriptItems.map((item) => {
              const active = item.id === currentScript.id
              const isOk = langProgress.masteredScriptIds.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedScriptId(item.id)
                    speakText(item.exampleNative, pack.ttsLang, { rate: settings.ttsRate })
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    active
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]'
                      : isOk
                        ? 'border-[var(--matcha-ok)]/50 bg-[var(--matcha-soft)]/40'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold">{item.symbol}</span>
                    {isOk && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--matcha-ok)]" />}
                  </div>
                  <div className="text-[11px] font-mono-code text-[var(--indigo-aizome)] mt-1 truncate">
                    {item.transliteration}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="xl:col-span-5 space-y-5">
            <div className="surface-card p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[var(--text-ink-muted)]">
                    {currentScript.group}
                  </div>
                  <div className="text-3xl font-extrabold mt-0.5">{currentScript.symbol}</div>
                  <div className="text-sm font-mono-code text-[var(--indigo-aizome)] font-bold">
                    {currentScript.transliteration}
                  </div>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <button
                    type="button"
                    onClick={() =>
                      speakText(currentScript.exampleNative, pack.ttsLang, {
                        rate: settings.ttsRate,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Écouter
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleScriptMastered(pack.id, currentScript.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      mastered
                        ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)] border-[var(--matcha-ok)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {mastered ? '✓ Maîtrisé' : 'Marquer acquis'}
                  </button>
                </div>
              </div>

              <div className="surface-muted p-3.5 text-sm">
                <strong>Mémo :</strong> {currentScript.mnemonicFr}
              </div>

              <div className="surface-muted p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-[var(--text-ink-muted)]">Exemple</div>
                  <div className="text-base font-bold">
                    {currentScript.exampleNative}{' '}
                    {currentScript.exampleTranslit && (
                      <span className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                        ({currentScript.exampleTranslit})
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[var(--text-ink-muted)]">
                    {currentScript.exampleFr}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakText(currentScript.exampleNative, pack.ttsLang, {
                      rate: settings.ttsRate,
                    })
                  }
                  className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                </button>
              </div>

              {currentScript.drawable && (
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <div className="text-xs font-bold uppercase text-[var(--text-ink-muted)] mb-2 flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5" />
                    Cahier de tracé interactif
                  </div>
                  <DrawingCanvas ghostChar={currentScript.symbol.split(' ')[0]} size={200} />
                </div>
              )}
            </div>

            {/* Quick QCM */}
            <div className="surface-card p-5 space-y-3">
              <div className="text-xs font-bold uppercase text-[var(--indigo-aizome)]">
                Quiz express · Quel son correspond à « {scriptQcmChoices.target.symbol} » ?
              </div>
              <div className="grid grid-cols-2 gap-2">
                {scriptQcmChoices.opts.map((opt) => {
                  const chosen = scriptPicked === opt.id
                  const right = opt.id === scriptQcmChoices.target.id
                  let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]'
                  if (scriptPicked) {
                    if (right) cls = 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                    else if (chosen) cls = 'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        if (scriptPicked) return
                        setScriptPicked(opt.id)
                        if (right) onRecordPractice(1, 5)
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer ${cls}`}
                    >
                      {opt.transliteration}
                    </button>
                  )
                })}
              </div>
              {scriptPicked && (
                <button
                  type="button"
                  onClick={() => {
                    setScriptPicked(null)
                    setScriptQcmIdx((i) => i + 1)
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Question suivante
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ===================== 3. CURRICULUM A1->B2 =====================
  if (activeTab === 'curriculum') {
    const quizCorrect = currentLesson.quiz.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length
    const quizPct = Math.round((quizCorrect / currentLesson.quiz.length) * 100)

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2.5">
            <span
              className="hanko-seal w-8 h-8 text-sm shrink-0"
              style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
            >
              {langMeta.scriptMonogram}
            </span>
            <span>{pack.nameFr} · Parcours progressif A1 → B2</span>
          </h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            4 paliers complets du CECR ({activeExamLabel}) avec dialogues audio, grammaire et validation à ≥ 60 %.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {pack.lessons.map((l) => {
              const active = l.id === currentLesson.id
              const done = langProgress.completedLessonIds.includes(l.id)
              const score = langProgress.lessonScores[l.id]
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSelectedLessonId(l.id)}
                  className={`w-full text-left p-4 rounded-xl border cursor-pointer ${
                    active
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)]">
                      {l.level} · Leçon {l.number}
                    </span>
                    <span className="flex items-center gap-1.5">
                      {score !== undefined && (
                        <span className={score >= 60 ? 'text-[var(--matcha-ok)]' : 'text-[var(--vermilion-hanko)]'}>
                          {score}%
                        </span>
                      )}
                      {done && <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)]" />}
                    </span>
                  </div>
                  <div className="font-bold text-sm mt-1.5">{l.title}</div>
                  <div className="text-xs text-[var(--text-ink-muted)] mt-0.5">{l.theme}</div>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8 surface-card p-5 sm:p-6 space-y-5">
            <div className="border-b border-[var(--border-subtle)] pb-4">
              <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                {currentLesson.level} · {currentLesson.officialRef}
              </div>
              <h2 className="text-xl font-extrabold mt-0.5">{currentLesson.title}</h2>
              <p className="text-sm text-[var(--text-ink-muted)] mt-1">{currentLesson.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'cando', label: '1. Can-do', icon: ListChecks },
                  { id: 'dialogue', label: '2. Dialogue Audio', icon: Headphones },
                  { id: 'grammar', label: '3. Grammaire', icon: BookOpen },
                  { id: 'quiz', label: '4. Quiz (≥60%)', icon: Award },
                ] as const
              ).map((t) => {
                const Icon = t.icon
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setLessonSubTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      lessonSubTab === t.id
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

            {lessonSubTab === 'cando' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  {currentLesson.canDo.map((cd) => {
                    const ok = langProgress.checkedCanDoIds.includes(cd.id)
                    return (
                      <button
                        key={cd.id}
                        type="button"
                        onClick={() => onToggleCanDo(pack.id, cd.id)}
                        className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer ${
                          ok
                            ? 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)]/50'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            ok ? 'text-[var(--matcha-ok)]' : 'text-[var(--text-ink-muted)]'
                          }`}
                        />
                        <span className="text-sm font-medium">{cd.text}</span>
                      </button>
                    )
                  })}
                </div>
                <div className="surface-muted p-4 text-sm">
                  <div className="text-xs font-bold uppercase text-[var(--vermilion-hanko)] mb-1">
                    Note culturelle
                  </div>
                  {currentLesson.culturalNote}
                </div>
              </div>
            )}

            {lessonSubTab === 'dialogue' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (isDialoguePlaying) {
                        stopSpeaking()
                        setIsDialoguePlaying(false)
                        setPlayingDialogueIdx(-1)
                        return
                      }
                      setIsDialoguePlaying(true)
                      playTextSequence(
                        currentLesson.dialogue.map((d) => d.native),
                        pack.ttsLang,
                        settings.ttsRate,
                        (idx) => setPlayingDialogueIdx(idx),
                        () => {
                          setIsDialoguePlaying(false)
                          setPlayingDialogueIdx(-1)
                        }
                      )
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                  >
                    {isDialoguePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isDialoguePlaying ? 'Arrêter' : 'Lire tout le dialogue'}
                  </button>
                </div>
                {currentLesson.dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border ${
                      playingDialogueIdx === idx
                        ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/60'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-[var(--indigo-aizome)]">
                        {line.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(line.native, pack.ttsLang, { rate: settings.ttsRate })
                        }
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Écouter
                      </button>
                    </div>
                    <div className="text-base font-bold">{line.native}</div>
                    {settings.showRomaji && line.translit && (
                      <div className="text-xs font-mono-code text-[var(--indigo-aizome)] mt-0.5">
                        {line.translit}
                      </div>
                    )}
                    <div className="text-sm text-[var(--text-ink-muted)] mt-1.5">{line.fr}</div>
                    {line.note && (
                      <div className="text-xs text-[var(--vermilion-hanko)] mt-1">💡 {line.note}</div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {lessonSubTab === 'grammar' && (
              <div className="space-y-4">
                {currentLesson.grammarPoints.map((gp) => (
                  <div key={gp.id} className="surface-muted p-4 space-y-2.5">
                    <div className="font-bold text-base">{gp.title}</div>
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--indigo-aizome)]">
                      {gp.pattern}
                    </div>
                    <p className="text-sm leading-relaxed">{gp.explanationFr}</p>
                    {gp.frenchTrap && (
                      <div className="text-xs p-2.5 rounded-lg bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)] font-medium">
                        ⚠ Piège francophone : {gp.frenchTrap}
                      </div>
                    )}
                    {gp.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="font-bold text-sm">{ex.native}</div>
                          {ex.translit && (
                            <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                              {ex.translit}
                            </div>
                          )}
                          <div className="text-xs text-[var(--text-ink-muted)]">{ex.fr}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(ex.native, pack.ttsLang, { rate: settings.ttsRate })
                          }
                          className="p-2 rounded-lg bg-[var(--bg-surface-muted)] cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                        </button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {lessonSubTab === 'quiz' && (
              <div className="space-y-4">
                {currentLesson.quiz.map((q, idx) => (
                  <div key={q.id} className="surface-muted p-4 space-y-2.5">
                    <div className="text-sm font-bold">
                      {idx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const picked = quizAnswers[q.id] === optIdx
                        const right = optIdx === q.correctIndex
                        let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                        if (quizSubmitted) {
                          if (right) cls = 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)] font-bold'
                          else if (picked) cls = 'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                        } else if (picked) {
                          cls = 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] font-semibold'
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((p) => ({ ...p, [q.id]: optIdx }))
                            }
                            className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-[var(--text-ink-muted)]">💡 {q.explanation}</div>
                    )}
                  </div>
                ))}

                {!quizSubmitted ? (
                  <button
                    type="button"
                    disabled={Object.keys(quizAnswers).length < currentLesson.quiz.length}
                    onClick={() => {
                      setQuizSubmitted(true)
                      onCompleteLessonQuiz(pack.id, currentLesson.id, quizPct)
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Valider mes réponses
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`px-4 py-2 rounded-xl text-sm font-bold ${
                        quizPct >= 60
                          ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                          : 'bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                      }`}
                    >
                      Score : {quizCorrect}/{currentLesson.quiz.length} ({quizPct}%)
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({})
                        setQuizSubmitted(false)
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
                    >
                      Refaire le quiz
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ===================== 4. VOCAB & SRS SM-2 (kanji tab) =====================
  if (activeTab === 'kanji') {
    const activeDue = dueCards[0]
    const intervals = activeDue ? previewIntervals(activeDue.state) : null

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2.5">
              <span
                className="hanko-seal w-8 h-8 text-sm shrink-0"
                style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
              >
                {langMeta.scriptMonogram}
              </span>
              <span>{pack.nameFr} · Vocabulaire A1→B2 & Révision SM-2</span>
            </h1>
            <p className="text-sm text-[var(--text-ink-muted)]">
              20 mots essentiels gradués (A1 à B2) avec écoute audio et flashcards à répétition espacée.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSrsSubTab('review')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                srsSubTab === 'review'
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
              }`}
            >
              Session SRS ({dueCards.length})
            </button>
            <button
              type="button"
              onClick={() => setSrsSubTab('vocab')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                srsSubTab === 'vocab'
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
              }`}
            >
              Liste des 20 mots
            </button>
          </div>
        </div>

        {srsSubTab === 'review' ? (
          activeDue && intervals ? (
            <div className="max-w-xl mx-auto surface-card p-6 sm:p-8 space-y-6 text-center">
              <div className="flex justify-between text-xs text-[var(--text-ink-muted)]">
                <span className="px-2 py-0.5 rounded bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] font-bold">
                  {activeDue.item.level} · {activeDue.item.category}
                </span>
                <span>{dueCards.length} restante(s)</span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold">{activeDue.item.native}</div>
              <button
                type="button"
                onClick={() =>
                  speakText(activeDue.item.native, pack.ttsLang, { rate: settings.ttsRate })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[var(--indigo-aizome)]" />
                Écouter
              </button>

              {!flipped ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="px-6 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer"
                  >
                    Afficher la traduction
                  </button>
                </div>
              ) : (
                <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
                  {activeDue.item.translit && (
                    <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                      {activeDue.item.translit}
                    </div>
                  )}
                  <div className="text-2xl font-extrabold">{activeDue.item.fr}</div>
                  <div className="text-xs text-[var(--text-ink-muted)]">
                    {activeDue.item.exampleNative} — {activeDue.item.exampleFr}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(
                      [
                        { q: 1 as SrsQuality, label: 'À revoir', cls: 'bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]' },
                        { q: 2 as SrsQuality, label: 'Difficile', cls: 'bg-[var(--yuzu-soft)] text-[var(--yuzu-due)]' },
                        { q: 3 as SrsQuality, label: 'Bien', cls: 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]' },
                        { q: 4 as SrsQuality, label: 'Facile', cls: 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]' },
                      ]
                    ).map((b) => (
                      <button
                        key={b.q}
                        type="button"
                        onClick={() => {
                          onReviewSrsCard(pack.id, activeDue.item.id, b.q)
                          setFlipped(false)
                        }}
                        className={`p-2.5 rounded-xl text-xs font-bold cursor-pointer ${b.cls}`}
                      >
                        <div>{b.label}</div>
                        <div className="opacity-80 mt-0.5">{intervals[b.q]}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-xl mx-auto surface-card p-8 text-center space-y-4">
              <Sparkles className="w-10 h-10 text-[var(--matcha-ok)] mx-auto" />
              <h2 className="text-lg font-bold">Aucune carte due en {pack.nameFr}</h2>
              <p className="text-xs text-[var(--text-ink-muted)]">
                Ajoutez des mots depuis l’onglet « Liste des 20 mots » pour alimenter votre révision SM-2.
              </p>
              <button
                type="button"
                onClick={() => setSrsSubTab('vocab')}
                className="px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
              >
                Voir le vocabulaire ({pack.vocab.length} mots)
              </button>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pack.vocab.map((v) => {
              const inSrs = Boolean(langProgress.srsCards[v.id])
              return (
                <div key={v.id} className="surface-card p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)]">
                      {v.level} · {v.category}
                    </span>
                    <button
                      type="button"
                      disabled={inSrs}
                      onClick={() => onAddVocabToSrs(pack.id, v.id, v.native)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg cursor-pointer ${
                        inSrs
                          ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                          : 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]'
                      }`}
                    >
                      {inSrs ? '✓ En SRS' : (
                        <>
                          <Plus className="w-3 h-3" /> + SRS
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-lg font-extrabold">{v.native}</div>
                      {v.translit && (
                        <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                          {v.translit}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(v.native, pack.ttsLang, { rate: settings.ttsRate })
                      }
                      className="p-2 rounded-lg bg-[var(--bg-surface-muted)] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                    </button>
                  </div>
                  <div className="text-sm font-semibold">{v.fr}</div>
                  <div className="text-xs text-[var(--text-ink-muted)] pt-1 border-t border-[var(--border-subtle)]/60">
                    {v.exampleNative} — {v.exampleFr}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // ===================== 5. GRAMMAR =====================
  if (activeTab === 'grammar') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2.5">
            <span
              className="hanko-seal w-8 h-8 text-sm shrink-0"
              style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
            >
              {langMeta.scriptMonogram}
            </span>
            <span>{pack.nameFr} · Grammaire essentielle A1 → B2</span>
          </h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            8 structures fondamentales graduées de A1 jusqu’au niveau B2 ({activeExamLabel}).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pack.grammar.map((g) => (
            <article key={g.id} className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
                  {g.level}
                </span>
              </div>
              <h2 className="text-base font-extrabold">{g.title}</h2>
              <div className="inline-block px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs font-semibold">
                {g.pattern}
              </div>
              <p className="text-sm text-[var(--text-ink-muted)]">{g.explanationFr}</p>
              {g.examples.map((ex, i) => (
                <div
                  key={i}
                  className="surface-muted p-3 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-bold text-sm">{ex.native}</div>
                    {ex.translit && (
                      <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                        {ex.translit}
                      </div>
                    )}
                    <div className="text-xs text-[var(--text-ink-muted)]">{ex.fr}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(ex.native, pack.ttsLang, { rate: settings.ttsRate })
                    }
                    className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                  </button>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    )
  }

  // ===================== 6. IMMERSION READING =====================
  if (activeTab === 'immersion') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2.5">
            <span
              className="hanko-seal w-8 h-8 text-sm shrink-0"
              style={{ borderColor: langMeta.accentHex, color: langMeta.accentHex }}
            >
              {langMeta.scriptMonogram}
            </span>
            <span>{pack.nameFr} · Lectures & Compréhension graduées</span>
          </h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Textes progressifs A2 & B2 avec audio natif, traduction masquable et questions de validation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {pack.readings.map((r) => {
              const active = r.id === currentReading.id
              const done = langProgress.completedReadingIds.includes(r.id)
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setSelectedReadingId(r.id)
                    setReadingAnswers({})
                    setReadingSubmitted(false)
                  }}
                  className={`w-full text-left p-4 rounded-xl border cursor-pointer ${
                    active
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span>{r.level}</span>
                    {done && <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)]" />}
                  </div>
                  <div className="font-bold text-sm mt-1">{r.title}</div>
                  <div className="text-xs text-[var(--indigo-aizome)]">{r.titleNative}</div>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8 surface-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                  {currentReading.level} · {currentReading.sourceLabel}
                </div>
                <h2 className="text-xl font-extrabold">{currentReading.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowTransFr((s) => !s)}
                className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-bold cursor-pointer"
              >
                {showTransFr ? 'Masquer FR' : 'Afficher traduction FR'}
              </button>
            </div>

            {currentReading.paragraphs.map((p, idx) => (
              <div key={idx} className="surface-muted p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-base font-semibold leading-relaxed">{p.native}</div>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(p.native, pack.ttsLang, { rate: settings.ttsRate })
                    }
                    className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                  </button>
                </div>
                {settings.showRomaji && p.translit && (
                  <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                    {p.translit}
                  </div>
                )}
                {showTransFr && (
                  <div className="text-sm text-[var(--text-ink-muted)] pt-1.5 border-t border-[var(--border-subtle)]/60">
                    {p.fr}
                  </div>
                )}
              </div>
            ))}

            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold">Compréhension (3 questions)</h3>
              {currentReading.questions.map((q, idx) => (
                <div key={q.id} className="surface-muted p-4 space-y-2">
                  <div className="text-sm font-bold">
                    {idx + 1}. {q.question}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const picked = readingAnswers[q.id] === oIdx
                      const right = oIdx === q.correctIndex
                      let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      if (readingSubmitted) {
                        if (right) cls = 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)] font-bold'
                        else if (picked) cls = 'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                      } else if (picked) {
                        cls = 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] font-semibold'
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={readingSubmitted}
                          onClick={() =>
                            setReadingAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {readingSubmitted && (
                    <div className="text-xs text-[var(--text-ink-muted)]">💡 {q.explanation}</div>
                  )}
                </div>
              ))}
              {!readingSubmitted && (
                <button
                  type="button"
                  disabled={
                    Object.keys(readingAnswers).length < currentReading.questions.length
                  }
                  onClick={() => {
                    setReadingSubmitted(true)
                    onCompleteReading(pack.id, currentReading.id)
                  }}
                  className="px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  Valider ma compréhension
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ===================== 7. OFFICIAL RESOURCES TAB (minato slot) =====================
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Compass className="w-6 h-6 text-[var(--indigo-aizome)]" />
          Ressources officielles — {pack.nameFr} ({pack.targetExam})
        </h1>
        <p className="text-sm text-[var(--text-ink-muted)]">
          Lien officiel avec les plateformes institutionnelles gratuites et articulation avec Minato.
        </p>
      </div>

      <div className="surface-card p-5 space-y-3 border-l-4 border-l-[var(--indigo-aizome)]">
        <div className="text-sm font-bold">Ce que propose Minato (`minato-jf.jp`)</div>
        <p className="text-sm text-[var(--text-ink-muted)]">{pack.minatoAvailabilityNote}</p>
      </div>

      <a
        href={pack.officialPlatform.url}
        target="_blank"
        rel="noreferrer"
        className="surface-card p-6 block hover:border-[var(--indigo-aizome)] transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase text-[var(--indigo-aizome)]">
              Plateforme officielle équivalente
            </div>
            <h2 className="text-xl font-extrabold">{pack.officialPlatform.name}</h2>
            <div className="text-xs font-semibold text-[var(--text-ink-muted)]">
              {pack.officialPlatform.org}
            </div>
            <p className="text-sm text-[var(--text-ink-muted)] pt-1">
              {pack.officialPlatform.descriptionFr}
            </p>
          </div>
          <ExternalLink className="w-5 h-5 text-[var(--indigo-aizome)] shrink-0 mt-1" />
        </div>
      </a>

      <div className="surface-card p-5 space-y-3">
        <h3 className="text-base font-extrabold flex items-center gap-2">
          <Layers className="w-4 h-4 text-[var(--indigo-aizome)]" />
          Feuille de route 0 → {targetLabel} ({activeTargetHours} h)
        </h3>
        <div className="space-y-2.5">
          {pack.roadmapPhases.map((p) => {
            const isTarget = isLevelTargeted(p.level, langProgress.targetLevel)
            const isOptional = isLevelOptionalForTarget(p.level, langProgress.targetLevel)
            return (
              <div
                key={p.phase}
                className={`surface-muted p-4 flex items-start justify-between gap-3 ${
                  isOptional ? 'opacity-60' : ''
                } ${isTarget ? 'border-[var(--indigo-aizome)]/40' : ''}`}
              >
                <div>
                  <div className="text-xs font-bold text-[var(--indigo-aizome)] flex items-center gap-2">
                    <span>
                      Phase {p.phase} · {p.level}
                    </span>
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
                  <div className="font-bold text-sm">{p.title}</div>
                  <div className="text-xs text-[var(--text-ink-muted)] mt-0.5">{p.details}</div>
                </div>
                <span className="hanko-seal px-2.5 py-0.5 text-xs shrink-0 kpi-value">
                  ~{p.hours} h
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
