import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Compass, RotateCcw, X } from 'lucide-react'
import { evaluatePlacement, PLACEMENT_QUESTIONS } from '../data/placementTest'
import type { CefrLevel } from '../types'

interface PlacementModalProps {
  isOpen: boolean
  onClose: () => void
  onApplyLevel: (level: CefrLevel, score: number, total: number, jumpToLessonId: string) => void
}

export const PlacementModal: React.FC<PlacementModalProps> = ({
  isOpen,
  onClose,
  onApplyLevel,
}) => {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)

  if (!isOpen) return null

  const currentQuestion = PLACEMENT_QUESTIONS[stepIndex]
  const total = PLACEMENT_QUESTIONS.length
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined

  const totalCorrect = PLACEMENT_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length

  const diagnosis = finished ? evaluatePlacement(answers) : null

  const resetTest = () => {
    setStepIndex(0)
    setAnswers({})
    setFinished(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="surface-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2.5">
            <span className="hanko-seal px-2 py-0.5 text-xs">診断</span>
            <div>
              <h2 className="text-lg font-bold">Test de positionnement Japonais (A1 → B2)</h2>
              <p className="text-xs text-[var(--text-ink-muted)]">
                12 questions graduées pour cibler votre point de départ optimal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--bg-surface-muted)] text-[var(--text-ink-muted)] cursor-pointer"
            aria-label="Fermer le test"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!finished && currentQuestion ? (
          <div className="mt-5 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-ink-muted)] mb-2">
                <span>
                  Question {stepIndex + 1} / {total}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] font-semibold">
                  Palier {currentQuestion.level}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                <div
                  className="h-full bg-[var(--indigo-aizome)] transition-all duration-300"
                  style={{ width: `${((stepIndex + 1) / total) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-base font-semibold">{currentQuestion.prompt}</p>
              {currentQuestion.jpContext && (
                <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-jp text-lg">
                  {currentQuestion.jpContext}
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] font-semibold'
                        : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-jp">{opt}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                disabled={stepIndex === 0}
                className="px-3 py-2 text-sm rounded-lg border border-[var(--border-subtle)] disabled:opacity-40 cursor-pointer"
              >
                Précédent
              </button>

              {stepIndex < total - 1 ? (
                <button
                  type="button"
                  disabled={selectedOption === undefined}
                  onClick={() => setStepIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--indigo-aizome)] text-white disabled:opacity-40 cursor-pointer"
                >
                  Suivant
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={selectedOption === undefined}
                  onClick={() => setFinished(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--matcha-ok)] text-white disabled:opacity-40 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Voir mon diagnostic
                </button>
              )}
            </div>
          </div>
        ) : diagnosis ? (
          <div className="mt-5 space-y-5">
            <div className="p-5 rounded-xl bg-[var(--indigo-soft)] border border-[var(--indigo-aizome)]/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--indigo-aizome)]">
                  Résultat : {totalCorrect} / {total} bonnes réponses
                </span>
                <span className="hanko-seal px-2.5 py-0.5 text-sm">
                  Niveau conseillé : {diagnosis.recommendedLevel}
                </span>
              </div>
              <h3 className="text-xl font-bold mt-2">{diagnosis.headline}</h3>
              <p className="text-sm text-[var(--text-ink-muted)] mt-1.5">{diagnosis.summaryFr}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => {
                const b = diagnosis.breakdown[lvl]
                return (
                  <div key={lvl} className="surface-muted p-3 text-center">
                    <div className="text-xs font-bold text-[var(--text-ink-muted)]">{lvl}</div>
                    <div className="text-lg font-extrabold mt-0.5">
                      {b.correct} / {b.total}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="surface-muted p-4 flex items-start gap-3">
              <Compass className="w-5 h-5 text-[var(--indigo-aizome)] shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold">Cours Minato officiel recommandé :</div>
                <div className="text-[var(--text-ink-muted)] mt-0.5">
                  <span className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] mr-1.5">
                    {diagnosis.recommendedMinatoCourseId}
                  </span>
                  {diagnosis.recommendedMinatoCourseTitle}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={resetTest}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Refaire le test
              </button>

              <button
                type="button"
                onClick={() => {
                  onApplyLevel(
                    diagnosis.recommendedLevel,
                    totalCorrect,
                    total,
                    diagnosis.recommendedLessonId
                  )
                  onClose()
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-[var(--indigo-aizome)] text-white hover:opacity-95 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Appliquer {diagnosis.recommendedLevel} à mon parcours
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
