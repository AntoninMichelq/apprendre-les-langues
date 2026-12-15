import React, { useEffect, useState } from 'react'
import {
  Award,
  BookOpen,
  CheckCircle2,
  Headphones,
  ListChecks,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { JapaneseText } from '../components/JapaneseText'
import { LESSONS } from '../data/lessonsData'
import type { AppSettings, CefrLevel, Lesson, UserProgress } from '../types'
import { playSequence, speakJapanese, stopSpeaking } from '../utils/speech'

interface CurriculumViewProps {
  progress: UserProgress
  settings: AppSettings
  selectedLessonId: string
  onSelectLesson: (lessonId: string) => void
  onToggleCanDo: (canDoId: string) => void
  onAddVocabToSrs: (vocabId: string, label: string) => void
  onCompleteLessonQuiz: (lessonId: string, scorePct: number, xpEarned: number) => void
}

type LessonTab = 'cando' | 'katsudoo' | 'rikai' | 'quiz'

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  progress,
  settings,
  selectedLessonId,
  onSelectLesson,
  onToggleCanDo,
  onAddVocabToSrs,
  onCompleteLessonQuiz,
}) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>('ALL')
  const [lessonTab, setLessonTab] = useState<LessonTab>('cando')
  const [playingIdx, setPlayingIdx] = useState(-1)
  const [isSequencePlaying, setIsSequencePlaying] = useState(false)

  // Quiz state per lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  const currentLesson: Lesson =
    LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0]

  useEffect(() => {
    stopSpeaking()
    setIsSequencePlaying(false)
    setPlayingIdx(-1)
    setQuizAnswers({})
    setQuizSubmitted(false)
  }, [currentLesson.id])

  useEffect(() => {
    return () => {
      stopSpeaking()
    }
  }, [])

  const visibleLessons =
    levelFilter === 'ALL'
      ? LESSONS
      : LESSONS.filter((l) => l.level === levelFilter)

  const handleTogglePlayDialogue = () => {
    if (isSequencePlaying) {
      stopSpeaking()
      setIsSequencePlaying(false)
      setPlayingIdx(-1)
      return
    }
    setIsSequencePlaying(true)
    const texts = currentLesson.dialogue.map((d) => d.reading || d.jp)
    playSequence(
      texts,
      settings.ttsRate,
      (idx) => setPlayingIdx(idx),
      () => {
        setIsSequencePlaying(false)
        setPlayingIdx(-1)
      }
    )
  }

  const handleSubmitQuiz = () => {
    const total = currentLesson.quiz.length
    const correct = currentLesson.quiz.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length
    const pct = Math.round((correct / total) * 100)
    setQuizSubmitted(true)
    onCompleteLessonQuiz(currentLesson.id, pct, pct >= 60 ? 50 : 15)
  }

  const quizCorrectCount = currentLesson.quiz.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length
  const quizPct = Math.round((quizCorrectCount / currentLesson.quiz.length) * 100)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Parcours Structuré A1 → B2</h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            16 leçons complètes suivant la pédagogie Marugoto (<em>Katsudoo & Rikai</em> + Can-do)
            puis la passerelle B1 et B2. Validation officielle à ≥ 60 %.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
              }`}
            >
              {lvl === 'ALL' ? 'Tous (16)' : lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left lesson list */}
        <div className="lg:col-span-4 space-y-2.5">
          {visibleLessons.map((lesson) => {
            const isActive = lesson.id === currentLesson.id
            const isDone = progress.completedLessonIds.includes(lesson.id)
            const bestScore = progress.lessonScores[lesson.id]
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]">
                      {lesson.level} · L{lesson.number}
                    </span>
                    {bestScore !== undefined && (
                      <span
                        className={`text-[11px] font-bold ${
                          bestScore >= 60
                            ? 'text-[var(--matcha-ok)]'
                            : 'text-[var(--vermilion-hanko)]'
                        }`}
                      >
                        {bestScore}%
                      </span>
                    )}
                  </div>
                  {isDone && (
                    <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)] shrink-0" />
                  )}
                </div>
                <div className="font-bold text-sm mt-1.5 leading-snug">{lesson.title}</div>
                <div className="text-xs text-[var(--text-ink-muted)] mt-0.5">
                  {lesson.theme} · ~{lesson.estimatedMinutes} min
                </div>
              </button>
            )
          })}
        </div>

        {/* Right active lesson reader */}
        <div className="lg:col-span-8 surface-card p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--indigo-aizome)]">
                Leçon {currentLesson.number} · {currentLesson.level} · {currentLesson.minatoRef}
              </span>
              {progress.completedLessonIds.includes(currentLesson.id) && (
                <span className="hanko-seal px-2 py-0.5 text-xs">済 Validée</span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">{currentLesson.title}</h2>
            <p className="text-sm text-[var(--text-ink-muted)]">{currentLesson.subtitle}</p>
          </div>

          {/* 4 Lesson Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'cando', label: '1. Objectifs Can-do', icon: ListChecks },
                { id: 'katsudoo', label: '2. Katsudoo (Dialogue)', icon: Headphones },
                { id: 'rikai', label: '3. Rikai (Grammaire & Vocab)', icon: BookOpen },
                { id: 'quiz', label: '4. Quiz validation (≥60%)', icon: Award },
              ] as { id: LessonTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
            ).map((t) => {
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLessonTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    lessonTab === t.id
                      ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                      : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] hover:bg-[var(--bg-inset)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* Tab 1: Can-do */}
          {lessonTab === 'cando' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {currentLesson.canDo.map((cd) => {
                  const checked = progress.checkedCanDoIds.includes(cd.id)
                  return (
                    <button
                      key={cd.id}
                      type="button"
                      onClick={() => onToggleCanDo(cd.id)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors ${
                        checked
                          ? 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)]/60'
                          : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          checked ? 'text-[var(--matcha-ok)]' : 'text-[var(--text-ink-muted)]'
                        }`}
                      />
                      <span className="text-sm font-medium">{cd.text}</span>
                    </button>
                  )
                })}
              </div>

              <div className="surface-muted p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--vermilion-hanko)] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Note culturelle japonaise
                </div>
                <p className="text-sm leading-relaxed">{currentLesson.culturalNote}</p>
              </div>
            </div>
          )}

          {/* Tab 2: Katsudoo Dialogue */}
          {lessonTab === 'katsudoo' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 surface-muted p-3.5">
                <div className="text-xs text-[var(--text-ink-muted)]">
                  Écoutez le dialogue en continu ou réplique par réplique pour pratiquer le shadowing.
                </div>
                <button
                  type="button"
                  onClick={handleTogglePlayDialogue}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--indigo-aizome)] text-white cursor-pointer"
                >
                  {isSequencePlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      Arrêter la lecture
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Lire tout le dialogue
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                {currentLesson.dialogue.map((line, idx) => {
                  const active = playingIdx === idx
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border transition-all ${
                        active
                          ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70 shadow-sm'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-[var(--indigo-aizome)]">
                          {line.speaker}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakJapanese(line.reading || line.jp, { rate: settings.ttsRate })}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--indigo-soft)] cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Écouter
                        </button>
                      </div>

                      <JapaneseText
                        jp={line.jp}
                        reading={line.reading}
                        romaji={line.romaji}
                        showFurigana={settings.showFurigana}
                        showRomaji={settings.showRomaji}
                        size="md"
                      />

                      <div className="text-sm text-[var(--text-ink-muted)] mt-2 pt-2 border-t border-[var(--border-subtle)]/60">
                        {line.fr}
                      </div>
                      {line.note && (
                        <div className="text-xs text-[var(--vermilion-hanko)] mt-1">
                          💡 {line.note}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Tab 3: Rikai Grammar & Vocab */}
          {lessonTab === 'rikai' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-bold">Points de grammaire (Rikai)</h3>
                {currentLesson.grammarPoints.map((gp, idx) => (
                  <div key={idx} className="surface-muted p-4 space-y-3">
                    <div>
                      <div className="font-bold text-base">{gp.title}</div>
                      <div className="mt-1 inline-block px-2.5 py-1 rounded-lg text-xs font-jp font-semibold bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--indigo-aizome)]">
                        {gp.pattern}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{gp.explanation}</p>
                    {gp.frenchTrap && (
                      <div className="text-xs p-2.5 rounded-lg bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)] font-medium">
                        ⚠ Piège francophone : {gp.frenchTrap}
                      </div>
                    )}
                    <div className="space-y-2">
                      {gp.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                        >
                          <JapaneseText
                            jp={ex.jp}
                            reading={ex.reading}
                            romaji={ex.romaji}
                            showFurigana={settings.showFurigana}
                            showRomaji={settings.showRomaji}
                            showSpeak
                            ttsRate={settings.ttsRate}
                            size="sm"
                          />
                          <div className="text-xs text-[var(--text-ink-muted)] mt-1">{ex.fr}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold">Vocabulaire clé de la leçon</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentLesson.vocab.map((v) => {
                    const inSrs = Boolean(progress.srsCards[v.id])
                    return (
                      <div
                        key={v.id}
                        className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between gap-2"
                      >
                        <JapaneseText
                          jp={v.jp}
                          reading={v.reading}
                          romaji={v.romaji}
                          showFurigana={settings.showFurigana}
                          showRomaji={settings.showRomaji}
                          showSpeak
                          ttsRate={settings.ttsRate}
                          size="md"
                        />
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]/60">
                          <span className="text-sm font-semibold">{v.fr}</span>
                          <button
                            type="button"
                            disabled={inSrs}
                            onClick={() => onAddVocabToSrs(v.id, v.jp)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                              inSrs
                                ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                                : 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] hover:opacity-90'
                            }`}
                          >
                            {inSrs ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                En SRS
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                + SRS
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Quiz */}
          {lessonTab === 'quiz' && (
            <div className="space-y-5">
              {currentLesson.quiz.map((q, qIdx) => {
                const picked = quizAnswers[q.id]
                return (
                  <div key={q.id} className="surface-muted p-4 space-y-3">
                    <div className="text-sm font-bold">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx
                        const isRight = optIdx === q.correctIndex
                        let cls =
                          'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-inset)]'
                        if (quizSubmitted) {
                          if (isRight) {
                            cls =
                              'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)] font-bold'
                          } else if (isPicked) {
                            cls =
                              'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                          }
                        } else if (isPicked) {
                          cls =
                            'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] font-semibold'
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-jp cursor-pointer transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-[var(--text-ink-muted)] pt-1">
                        💡 {q.explanation}
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {!quizSubmitted ? (
                  <button
                    type="button"
                    disabled={
                      Object.keys(quizAnswers).length < currentLesson.quiz.length
                    }
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Valider mes réponses
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-between w-full gap-3">
                    <div
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold ${
                        quizPct >= 60
                          ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                          : 'bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                      }`}
                    >
                      Score : {quizCorrectCount}/{currentLesson.quiz.length} ({quizPct}%) —{' '}
                      {quizPct >= 60
                        ? 'Leçon validée (seuil Minato 60 % atteint) ! +50 XP'
                        : 'En dessous de 60 %. Relisez les fiches et réessayez.'}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({})
                        setQuizSubmitted(false)
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Refaire le quiz
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
