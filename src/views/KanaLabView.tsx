import React, { useMemo, useState } from 'react'
import { Check, CheckCircle2, Headphones, Keyboard, PenTool, RefreshCw, Volume2 } from 'lucide-react'
import { DrawingCanvas } from '../components/DrawingCanvas'
import {
  DAKUTEN_PAIRS,
  HIRAGANA_BASIC,
  KANA_DRILL_WORDS,
  KANA_GRID_COLS,
  KANA_GRID_ROWS,
  KANA_ROW_LABELS,
  KATAKANA_BASIC,
  YOON_LIST,
} from '../data/kanaData'
import type { KanaChar, KanaDrillWord } from '../types'
import { speakJapanese } from '../utils/speech'

interface KanaLabViewProps {
  masteredKanaIds: string[]
  onToggleMasteredKana: (id: string) => void
  onRecordPractice: (minutes: number, xp: number) => void
  ttsRate: number
}

type KanaTab = 'hiragana' | 'katakana' | 'dakuten' | 'yoon' | 'drill'
type DrillMode = 'qcm' | 'dictation' | 'typing'

function pickNextQcm(pool: KanaChar[]) {
  const target = pool[Math.floor(Math.random() * pool.length)]
  const wrongs = pool
    .filter((c) => c.id !== target.id && c.romaji !== target.romaji)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
  const options = [target, ...wrongs].sort(() => Math.random() - 0.5)
  return { target, options }
}

function pickNextWord(words: KanaDrillWord[]) {
  return words[Math.floor(Math.random() * words.length)]
}

export const KanaLabView: React.FC<KanaLabViewProps> = ({
  masteredKanaIds,
  onToggleMasteredKana,
  onRecordPractice,
  ttsRate,
}) => {
  const [tab, setTab] = useState<KanaTab>('hiragana')
  const [selectedKana, setSelectedKana] = useState<KanaChar>(HIRAGANA_BASIC[0])

  // Drill states
  const [drillMode, setDrillMode] = useState<DrillMode>('qcm')
  const [drillScript, setDrillScript] = useState<'hiragana' | 'katakana' | 'all'>('all')
  const [drillScore, setDrillScore] = useState({ correct: 0, total: 0 })
  const [qcmState, setQcmState] = useState(() => pickNextQcm(HIRAGANA_BASIC))
  const [qcmPicked, setQcmPicked] = useState<string | null>(null)
  const [typingWord, setTypingWord] = useState<KanaDrillWord>(() => pickNextWord(KANA_DRILL_WORDS))
  const [typingInput, setTypingInput] = useState('')
  const [typingFeedback, setTypingFeedback] = useState<'idle' | 'ok' | 'err'>('idle')

  const drillPool = useMemo(() => {
    if (drillScript === 'hiragana') return HIRAGANA_BASIC
    if (drillScript === 'katakana') return KATAKANA_BASIC
    return [...HIRAGANA_BASIC, ...KATAKANA_BASIC]
  }, [drillScript])

  const wordPool = useMemo(() => {
    if (drillScript === 'all') return KANA_DRILL_WORDS
    return KANA_DRILL_WORDS.filter((w) => w.type === drillScript)
  }, [drillScript])

  const activeGridChars = tab === 'katakana' ? KATAKANA_BASIC : HIRAGANA_BASIC

  const handleSelectChar = (c: KanaChar) => {
    setSelectedKana(c)
    speakJapanese(c.kana, { rate: ttsRate })
  }

  const nextDrillQuestion = () => {
    setQcmPicked(null)
    setQcmState(pickNextQcm(drillPool))
    setTypingWord(pickNextWord(wordPool))
    setTypingInput('')
    setTypingFeedback('idle')
  }

  const handleQcmAnswer = (optionId: string) => {
    if (qcmPicked) return
    setQcmPicked(optionId)
    const isOk = optionId === qcmState.target.id
    setDrillScore((s) => ({ correct: s.correct + (isOk ? 1 : 0), total: s.total + 1 }))
    if (isOk) {
      onRecordPractice(1, 5)
      if (!masteredKanaIds.includes(qcmState.target.id)) {
        onToggleMasteredKana(qcmState.target.id)
      }
    }
  }

  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!typingInput.trim() || typingFeedback !== 'idle') return
    const normalized = typingInput.trim().toLowerCase().replace(/\s+/g, '')
    const expected = typingWord.romaji.toLowerCase()
    const isOk = normalized === expected
    setTypingFeedback(isOk ? 'ok' : 'err')
    setDrillScore((s) => ({ correct: s.correct + (isOk ? 1 : 0), total: s.total + 1 }))
    if (isOk) {
      onRecordPractice(1, 10)
      speakJapanese(typingWord.jp, { rate: ttsRate })
    }
  }

  const masteredHira = HIRAGANA_BASIC.filter((c) => masteredKanaIds.includes(c.id)).length
  const masteredKata = KATAKANA_BASIC.filter((c) => masteredKanaIds.includes(c.id)).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Labo Kana (Hiragana & Katakana)</h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Inspiré des cours officiels Minato (28 h) et de l’application <em>Memory Hint</em> :
            mnémotechniques en français, audio natif, tracé tactile et saisie clavier.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            Hiragana : {masteredHira}/46
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            Katakana : {masteredKata}/46
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'hiragana', label: 'Hiragana (46)' },
            { id: 'katakana', label: 'Katakana (46)' },
            { id: 'dakuten', label: 'Dakuten ゛/゜ (25)' },
            { id: 'yoon', label: 'Yōon combinés (33)' },
            { id: 'drill', label: 'Entraînement interactif' },
          ] as { id: KanaTab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id)
              if (t.id === 'hiragana') setSelectedKana(HIRAGANA_BASIC[0])
              if (t.id === 'katakana') setSelectedKana(KATAKANA_BASIC[0])
            }}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Grid + Inspector for Hiragana / Katakana */}
      {(tab === 'hiragana' || tab === 'katakana') && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* 5x10 Gojuon Grid */}
          <div className="xl:col-span-7 surface-card p-4 overflow-x-auto">
            <div className="min-w-[440px]">
              <div className="grid grid-cols-6 gap-2 mb-2 text-center text-xs font-bold text-[var(--text-ink-muted)]">
                <div>Ligne</div>
                {KANA_GRID_COLS.map((c) => (
                  <div key={c} className="uppercase">
                    -{c}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {KANA_GRID_ROWS.map((rowKey) => {
                  const rowChars = activeGridChars.filter((c) => c.row === rowKey)
                  return (
                    <div key={rowKey} className="grid grid-cols-6 gap-2 items-center">
                      <div className="text-xs font-bold text-[var(--text-ink-muted)] text-center">
                        {KANA_ROW_LABELS[rowKey]}
                      </div>
                      {KANA_GRID_COLS.map((colKey) => {
                        // Special case for row w: 'wo' in col o, 'n' in col e/u slot
                        let match = rowChars.find((c) => c.col === colKey)
                        if (rowKey === 'w' && colKey === 'u') {
                          match = rowChars.find((c) => c.col === 'n')
                        }
                        if (!match) {
                          return (
                            <div
                              key={colKey}
                              className="h-14 rounded-xl border border-dashed border-[var(--border-subtle)]/50 opacity-40"
                            />
                          )
                        }
                        const isSelected = selectedKana.id === match.id
                        const isMastered = masteredKanaIds.includes(match.id)
                        return (
                          <button
                            key={match.id}
                            type="button"
                            onClick={() => handleSelectChar(match!)}
                            className={`relative h-14 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] ring-2 ring-[var(--indigo-aizome)]/30'
                                : isMastered
                                  ? 'border-[var(--matcha-ok)]/50 bg-[var(--matcha-soft)]/50 hover:bg-[var(--matcha-soft)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                            }`}
                          >
                            <span className="font-jp text-xl font-bold leading-none">
                              {match.kana}
                            </span>
                            <span className="text-[11px] font-mono-code text-[var(--text-ink-muted)] mt-1">
                              {match.romaji}
                            </span>
                            {isMastered && (
                              <Check className="w-3 h-3 text-[var(--matcha-ok)] absolute top-1 right-1" />
                            )}
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Character Detail + Canvas */}
          <div className="xl:col-span-5 surface-card p-5 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-[var(--indigo-soft)] border border-[var(--indigo-aizome)]/30 flex items-center justify-center font-jp text-5xl font-bold text-[var(--indigo-aizome)]">
                  {selectedKana.kana}
                </div>
                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-[var(--text-ink-muted)]">
                    {selectedKana.type === 'hiragana' ? 'Hiragana' : 'Katakana'}
                  </div>
                  <div className="text-3xl font-extrabold font-mono-code">
                    {selectedKana.romaji}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => speakJapanese(selectedKana.kana, { rate: 0.9 })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--indigo-aizome)] text-white cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => speakJapanese(selectedKana.kana, { rate: 0.55 })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] cursor-pointer"
                    >
                      Lent
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleMasteredKana(selectedKana.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  masteredKanaIds.includes(selectedKana.id)
                    ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)] border-[var(--matcha-ok)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)] hover:bg-[var(--bg-surface-muted)]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {masteredKanaIds.includes(selectedKana.id) ? 'Maîtrisé' : 'Marquer acquis'}
              </button>
            </div>

            <div className="surface-muted p-4 space-y-2 text-sm">
              <div className="font-bold text-[var(--indigo-aizome)]">
                Astuce mnémotechnique (Memory Hint)
              </div>
              <p>{selectedKana.mnemonic}</p>
              {selectedKana.confusionHint && (
                <p className="text-xs text-[var(--vermilion-hanko)] font-medium pt-1">
                  ⚠ Vigilance : {selectedKana.confusionHint}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between surface-muted p-3.5">
              <div>
                <div className="text-xs text-[var(--text-ink-muted)]">Mot d’exemple</div>
                <div className="font-jp text-lg font-bold">{selectedKana.exampleWord}</div>
                <div className="text-xs text-[var(--text-ink-muted)]">
                  {selectedKana.exampleFr}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(selectedKana.exampleWord, { rate: ttsRate })}
                className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] cursor-pointer"
                aria-label="Écouter le mot exemple"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-ink-muted)] mb-3 flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5" />
                Cahier d’écriture interactif
              </div>
              <DrawingCanvas ghostChar={selectedKana.kana} size={220} />
            </div>
          </div>
        </div>
      )}

      {/* Dakuten & Handakuten */}
      {tab === 'dakuten' && (
        <div className="surface-card p-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold">Sons voisés (濁音 Dakuten ゛ & 半濁音 Handakuten ゜)</h2>
            <p className="text-sm text-[var(--text-ink-muted)]">
              Ajouter deux petits traits (゛) transforme K→G, S→Z, T→D, H→B. Le petit cercle (゜)
              transforme H→P. Cliquez sur une carte pour entendre le son.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {DAKUTEN_PAIRS.map((d) => (
              <button
                key={d.romaji}
                type="button"
                onClick={() => speakJapanese(d.hiragana, { rate: ttsRate })}
                className="surface-muted p-3.5 flex items-center justify-between hover:border-[var(--indigo-aizome)] cursor-pointer transition-colors"
              >
                <div className="text-left">
                  <div className="font-jp text-xl font-bold">
                    {d.hiragana} <span className="text-[var(--text-ink-muted)] text-base">/ {d.katakana}</span>
                  </div>
                  <div className="text-xs font-mono-code text-[var(--indigo-aizome)] font-semibold">
                    {d.romaji}
                  </div>
                </div>
                <Volume2 className="w-4 h-4 text-[var(--text-ink-muted)]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Yoon */}
      {tab === 'yoon' && (
        <div className="surface-card p-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold">Sons contractés (拗音 Yōon : きゃ・しゃ・ちゃ…)</h2>
            <p className="text-sm text-[var(--text-ink-muted)]">
              Un kana en -i suivi d’un petit ゃ / ゅ / ょ fusionne en une seule syllabe (ex. き + ゃ = kya).
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {YOON_LIST.map((y) => (
              <button
                key={y.romaji}
                type="button"
                onClick={() => speakJapanese(y.hiragana, { rate: ttsRate })}
                className="surface-muted p-3 text-center hover:border-[var(--indigo-aizome)] cursor-pointer transition-colors"
              >
                <div className="font-jp text-lg font-bold">
                  {y.hiragana} <span className="text-sm text-[var(--text-ink-muted)]">· {y.katakana}</span>
                </div>
                <div className="text-xs font-mono-code text-[var(--indigo-aizome)] mt-0.5">
                  {y.romaji}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Drill */}
      {tab === 'drill' && (
        <div className="surface-card p-6 space-y-6 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'qcm', label: 'QCM Visuel', icon: Check },
                  { id: 'dictation', label: 'Dictée Audio', icon: Headphones },
                  { id: 'typing', label: 'Lecture Mots (Clavier)', icon: Keyboard },
                ] as { id: DrillMode; label: string; icon: React.ComponentType<{ className?: string }> }[]
              ).map((m) => {
                const Icon = m.icon
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setDrillMode(m.id)
                      nextDrillQuestion()
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      drillMode === m.id
                        ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {m.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'hiragana', 'katakana'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setDrillScript(s)
                    setTimeout(nextDrillQuestion, 0)
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-semibold border cursor-pointer ${
                    drillScript === s
                      ? 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border-[var(--indigo-aizome)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
                  }`}
                >
                  {s === 'all' ? 'Tous' : s === 'hiragana' ? 'Hiragana' : 'Katakana'}
                </button>
              ))}
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-[var(--matcha-soft)] text-[var(--matcha-ok)]">
                Score : {drillScore.correct}/{drillScore.total}
              </span>
            </div>
          </div>

          {drillMode !== 'typing' ? (
            <div className="space-y-5">
              <div className="surface-muted p-8 text-center space-y-3">
                {drillMode === 'qcm' ? (
                  <>
                    <div className="text-xs uppercase font-bold text-[var(--text-ink-muted)]">
                      Quel est le romaji de ce caractère ?
                    </div>
                    <div className="font-jp text-7xl font-bold">{qcmState.target.kana}</div>
                  </>
                ) : (
                  <>
                    <div className="text-xs uppercase font-bold text-[var(--text-ink-muted)]">
                      Écoutez le son et choisissez le bon caractère
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(qcmState.target.kana, { rate: 0.8 })}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--indigo-aizome)] text-white font-semibold text-base cursor-pointer"
                    >
                      <Volume2 className="w-5 h-5" />
                      Écouter le son ({qcmState.target.type})
                    </button>
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {qcmState.options.map((opt) => {
                  const chosen = qcmPicked === opt.id
                  const isRight = opt.id === qcmState.target.id
                  let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                  if (qcmPicked) {
                    if (isRight) cls = 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                    else if (chosen) cls = 'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleQcmAnswer(opt.id)}
                      className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${cls}`}
                    >
                      <div className={drillMode === 'qcm' ? 'text-xl font-mono-code font-bold' : 'font-jp text-3xl font-bold'}>
                        {drillMode === 'qcm' ? opt.romaji : opt.kana}
                      </div>
                    </button>
                  )
                })}
              </div>

              {qcmPicked && (
                <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface-muted)]">
                  <div className="text-sm">
                    <strong>
                      {qcmState.target.kana} = {qcmState.target.romaji}
                    </strong>{' '}
                    — {qcmState.target.mnemonic}
                  </div>
                  <button
                    type="button"
                    onClick={nextDrillQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--indigo-aizome)] text-white cursor-pointer shrink-0 ml-3"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Suivant
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleTypingSubmit} className="space-y-4">
              <div className="surface-muted p-8 text-center space-y-2">
                <div className="text-xs uppercase font-bold text-[var(--text-ink-muted)]">
                  Tapez la lecture Romaji de ce mot réel ({typingWord.type})
                </div>
                <div className="font-jp text-5xl font-bold">{typingWord.jp}</div>
                <div className="text-sm text-[var(--text-ink-muted)]">
                  Sens : « {typingWord.fr} »
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={typingInput}
                  onChange={(e) => setTypingInput(e.target.value)}
                  placeholder="Ex : ohayou, resutoran..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono-code text-base outline-none focus:border-[var(--indigo-aizome)]"
                />
                {typingFeedback === 'idle' ? (
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white font-semibold cursor-pointer"
                  >
                    Vérifier
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextDrillQuestion}
                    className="px-5 py-2.5 rounded-xl bg-[var(--matcha-ok)] text-white font-semibold cursor-pointer"
                  >
                    Mot suivant →
                  </button>
                )}
              </div>

              {typingFeedback !== 'idle' && (
                <div
                  className={`p-3.5 rounded-xl text-sm font-medium ${
                    typingFeedback === 'ok'
                      ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                      : 'bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                  }`}
                >
                  {typingFeedback === 'ok'
                    ? `Exact ! ${typingWord.jp} se lit bien « ${typingWord.romaji} ».`
                    : `Réponse attendue : « ${typingWord.romaji} » (${typingWord.jp} = ${typingWord.fr}).`}
                </div>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  )
}
