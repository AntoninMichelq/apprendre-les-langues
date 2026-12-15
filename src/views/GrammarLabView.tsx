import React, { useMemo, useState } from 'react'
import { BookOpen, RefreshCw, Scale, Search, Sparkles, Volume2 } from 'lucide-react'
import { JapaneseText } from '../components/JapaneseText'
import { GRAMMAR_COMPARISONS, GRAMMAR_POINTS, VERBS } from '../data/grammarData'
import type { AppSettings, CefrLevel } from '../types'
import {
  CONJUGATION_FORMS,
  conjugateVerb,
  generateConjugationQuestion,
} from '../utils/conjugator'
import { speakJapanese } from '../utils/speech'

interface GrammarLabViewProps {
  settings: AppSettings
  onRecordPractice: (minutes: number, xp: number) => void
}

type GrammarTab = 'library' | 'nuances' | 'conjugator' | 'trainer'

export const GrammarLabView: React.FC<GrammarLabViewProps> = ({
  settings,
  onRecordPractice,
}) => {
  const [tab, setTab] = useState<GrammarTab>('library')
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVerbId, setSelectedVerbId] = useState<string>(VERBS[0].id)

  // Conjugation Trainer state
  const [trainerMaxLevel, setTrainerMaxLevel] = useState<CefrLevel>('B1')
  const [question, setQuestion] = useState(() =>
    generateConjugationQuestion(VERBS, 'B1')
  )
  const [pickedChoice, setPickedChoice] = useState<string | null>(null)
  const [trainerScore, setTrainerScore] = useState({ correct: 0, total: 0 })

  const filteredGrammar = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return GRAMMAR_POINTS.filter((g) => {
      if (levelFilter !== 'ALL' && g.level !== levelFilter) return false
      if (!q) return true
      return (
        g.title.toLowerCase().includes(q) ||
        g.pattern.toLowerCase().includes(q) ||
        g.meaningFr.toLowerCase().includes(q) ||
        g.explanationFr.toLowerCase().includes(q)
      )
    })
  }, [levelFilter, searchQuery])

  const selectedVerb = VERBS.find((v) => v.id === selectedVerbId) ?? VERBS[0]
  const conjugatedForms = useMemo(
    () => conjugateVerb(selectedVerb.dict, selectedVerb.group),
    [selectedVerb]
  )

  const handleNextTrainer = (lvl: CefrLevel = trainerMaxLevel) => {
    setPickedChoice(null)
    setQuestion(generateConjugationQuestion(VERBS, lvl))
  }

  const handleTrainerAnswer = (choice: string) => {
    if (pickedChoice) return
    setPickedChoice(choice)
    const ok = choice === question.answer
    setTrainerScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }))
    if (ok) {
      onRecordPractice(1, 8)
      speakJapanese(choice, { rate: settings.ttsRate })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Grammaire A1→B2 & Labo de Conjugaison</h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            40 fiches essentielles (N5→N2), comparateur de pièges classiques, conjugueur 13 formes et
            entraîneur interactif.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'library', label: 'Bibliothèque (40 fiches)', icon: BookOpen },
            { id: 'nuances', label: 'Comparateur de nuances', icon: Scale },
            { id: 'conjugator', label: 'Conjugueur (32 verbes × 13 formes)', icon: Sparkles },
            { id: 'trainer', label: 'Entraîneur de conjugaison', icon: RefreshCw },
          ] as { id: GrammarTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* TAB 1: Grammar Library */}
      {tab === 'library' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-[var(--text-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Chercher un point (は, てしまう, ざるを得ない, Keigo...)"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm outline-none focus:border-[var(--indigo-aizome)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border-[var(--indigo-aizome)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
                  }`}
                >
                  {lvl === 'ALL' ? 'Tous (40)' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGrammar.map((g) => (
              <article key={g.id} className="surface-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
                    {g.level} · JLPT {g.jlpt}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-ink-muted)]">
                    {g.meaningFr}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-extrabold">{g.title}</h2>
                  <div className="mt-1.5 inline-block px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-jp text-xs font-semibold">
                    {g.pattern}
                  </div>
                </div>

                <p className="text-sm text-[var(--text-ink-muted)] leading-relaxed">
                  {g.explanationFr}
                </p>

                {g.nuanceFr && (
                  <p className="text-xs text-[var(--vermilion-hanko)] font-medium">
                    💡 {g.nuanceFr}
                  </p>
                )}

                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]/70">
                  {g.examples.map((ex, i) => (
                    <div key={i} className="surface-muted p-3">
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
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Nuances Comparisons */}
      {tab === 'nuances' && (
        <div className="space-y-5">
          {GRAMMAR_COMPARISONS.map((cmp) => (
            <section key={cmp.id} className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold">{cmp.title}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
                  Palier {cmp.level}
                </span>
              </div>
              <p className="text-sm text-[var(--text-ink-muted)]">{cmp.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {cmp.rows.map((r, idx) => (
                  <div key={idx} className="surface-muted p-3.5 space-y-1.5">
                    <div className="font-jp font-bold text-sm text-[var(--indigo-aizome)]">
                      {r.form}
                    </div>
                    <div className="text-xs font-semibold">{r.usage}</div>
                    <div className="pt-1">
                      <JapaneseText
                        jp={r.exampleJp}
                        reading={r.exampleReading}
                        showFurigana={settings.showFurigana}
                        showRomaji={false}
                        showSpeak
                        ttsRate={settings.ttsRate}
                        size="sm"
                      />
                      <div className="text-xs text-[var(--text-ink-muted)] mt-1">
                        {r.exampleFr}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* TAB 3: Verb Conjugator */}
      {tab === 'conjugator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 surface-card p-4 space-y-2 max-h-[650px] overflow-y-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-ink-muted)] px-1 pb-1">
              Choisissez un verbe (32)
            </div>
            {VERBS.map((v) => {
              const active = v.id === selectedVerb.id
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVerbId(v.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                  }`}
                >
                  <div>
                    <div className="font-jp font-bold text-base">
                      {v.dict}{' '}
                      <span className="text-xs font-normal text-[var(--text-ink-muted)]">
                        ({v.reading})
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-ink-muted)]">{v.fr}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]">
                    {v.group}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8 surface-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="text-xs font-bold uppercase text-[var(--indigo-aizome)]">
                  Groupe : {selectedVerb.group} · Niveau {selectedVerb.level}
                </div>
                <h2 className="text-2xl font-extrabold font-jp mt-0.5">
                  {selectedVerb.dict}{' '}
                  <span className="text-base font-normal text-[var(--text-ink-muted)]">
                    （{selectedVerb.reading} / {selectedVerb.romaji}）— {selectedVerb.fr}
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => speakJapanese(selectedVerb.reading, { rate: settings.ttsRate })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Écouter
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONJUGATION_FORMS.map((meta) => {
                const value = conjugatedForms[meta.key]
                return (
                  <div
                    key={meta.key}
                    className="surface-muted p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-ink-muted)]">
                        <span className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                          {meta.level}
                        </span>
                        <span>{meta.labelFr}</span>
                      </div>
                      <div className="font-jp text-xl font-bold mt-1">{value}</div>
                      <div className="text-[11px] text-[var(--text-ink-muted)] mt-0.5">
                        {meta.usageNote}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(value, { rate: settings.ttsRate })}
                      className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] cursor-pointer shrink-0"
                      aria-label={`Écouter ${value}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Trainer */}
      {tab === 'trainer' && (
        <div className="max-w-2xl mx-auto surface-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[var(--text-ink-muted)] mr-1">
                Plafond :
              </span>
              {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setTrainerMaxLevel(lvl)
                    handleNextTrainer(lvl)
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    trainerMaxLevel === lvl
                      ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
                  }`}
                >
                  jusqu’à {lvl}
                </button>
              ))}
            </div>

            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[var(--matcha-soft)] text-[var(--matcha-ok)]">
              Score : {trainerScore.correct}/{trainerScore.total}
            </span>
          </div>

          <div className="surface-muted p-6 text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--indigo-aizome)]">
              Transformez à la forme : {question.targetForm.labelFr} ({question.targetForm.jpTag})
            </div>
            <div className="font-jp text-4xl font-extrabold pt-1">{question.verb.dict}</div>
            <div className="text-sm text-[var(--text-ink-muted)]">
              {question.verb.reading} ({question.verb.romaji}) — « {question.verb.fr} » · groupe{' '}
              <span className="font-semibold">{question.verb.group}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.choices.map((choice) => {
              const isPicked = pickedChoice === choice
              const isRight = choice === question.answer
              let cls =
                'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
              if (pickedChoice) {
                if (isRight) {
                  cls =
                    'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                } else if (isPicked) {
                  cls =
                    'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                }
              }
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => handleTrainerAnswer(choice)}
                  className={`p-4 rounded-xl border font-jp text-xl font-bold cursor-pointer transition-all ${cls}`}
                >
                  {choice}
                </button>
              )
            })}
          </div>

          {pickedChoice && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[var(--bg-surface-muted)]">
              <div className="text-sm">
                <strong>{question.answer}</strong> — {question.targetForm.usageNote}
              </div>
              <button
                type="button"
                onClick={() => handleNextTrainer()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Question suivante
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
