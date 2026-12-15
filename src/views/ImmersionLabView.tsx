import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pause,
  Play,
  Plus,
  Puzzle,
  RotateCcw,
  Volume2,
} from 'lucide-react'
import { JapaneseText } from '../components/JapaneseText'
import { READING_PASSAGES } from '../data/immersionData'
import type { AppSettings, CefrLevel, CustomCard, GlossaryItem, UserProgress } from '../types'
import { playSequence, speakJapanese, stopSpeaking } from '../utils/speech'

interface ImmersionLabViewProps {
  progress: UserProgress
  settings: AppSettings
  onCompleteReading: (readingId: string) => void
  onAddGlossaryToSrs: (item: Omit<CustomCard, 'id'>) => void
}

export const ImmersionLabView: React.FC<ImmersionLabViewProps> = ({
  progress,
  settings,
  onCompleteReading,
  onAddGlossaryToSrs,
}) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>('ALL')
  const [selectedId, setSelectedId] = useState(READING_PASSAGES[0].id)
  const [speed, setSpeed] = useState(0.85)
  const [showTranslations, setShowTranslations] = useState(false)
  const [activeGlossary, setActiveGlossary] = useState<GlossaryItem | null>(null)
  const [playingParaIdx, setPlayingParaIdx] = useState(-1)
  const [isPlayingAll, setIsPlayingAll] = useState(false)

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  // Sentence Builder state
  const [placedTiles, setPlacedTiles] = useState<string[]>([])
  const [shuffledTiles, setShuffledTiles] = useState<string[]>([])
  const [builderStatus, setBuilderStatus] = useState<'idle' | 'ok' | 'err'>('idle')

  const passage =
    READING_PASSAGES.find((p) => p.id === selectedId) ?? READING_PASSAGES[0]

  useEffect(() => {
    stopSpeaking()
    setIsPlayingAll(false)
    setPlayingParaIdx(-1)
    setActiveGlossary(passage.glossary[0] ?? null)
    setAnswers({})
    setQuizSubmitted(false)
    setPlacedTiles([])
    setBuilderStatus('idle')
    setShuffledTiles(
      [...passage.sentenceBuilderTarget.tiles].sort(() => Math.random() - 0.5)
    )
  }, [passage])

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  const visiblePassages =
    levelFilter === 'ALL'
      ? READING_PASSAGES
      : READING_PASSAGES.filter((p) => p.level === levelFilter)

  const handleTogglePlayAll = () => {
    if (isPlayingAll) {
      stopSpeaking()
      setIsPlayingAll(false)
      setPlayingParaIdx(-1)
      return
    }
    setIsPlayingAll(true)
    playSequence(
      passage.paragraphs.map((p) => p.reading || p.jp),
      speed,
      (idx) => setPlayingParaIdx(idx),
      () => {
        setIsPlayingAll(false)
        setPlayingParaIdx(-1)
      }
    )
  }

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true)
    const correct = passage.questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length
    if (correct >= 2) {
      onCompleteReading(passage.id)
    }
  }

  const handleTileClick = (tile: string, idxInPool: number) => {
    if (builderStatus === 'ok') return
    setPlacedTiles((prev) => [...prev, tile])
    setShuffledTiles((prev) => prev.filter((_, i) => i !== idxInPool))
    setBuilderStatus('idle')
  }

  const handlePlacedRemove = (tile: string, idxInPlaced: number) => {
    if (builderStatus === 'ok') return
    setPlacedTiles((prev) => prev.filter((_, i) => i !== idxInPlaced))
    setShuffledTiles((prev) => [...prev, tile])
    setBuilderStatus('idle')
  }

  const verifyBuilder = () => {
    const isOk =
      placedTiles.join('') === passage.sentenceBuilderTarget.correctOrder.join('')
    setBuilderStatus(isOk ? 'ok' : 'err')
    if (isOk) {
      speakJapanese(passage.sentenceBuilderTarget.reading, { rate: speed })
    }
  }

  const resetBuilder = () => {
    setPlacedTiles([])
    setShuffledTiles(
      [...passage.sentenceBuilderTarget.tiles].sort(() => Math.random() - 0.5)
    )
    setBuilderStatus('idle')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Atelier Lecture & Écoute graduée (A1 → B2)</h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Inspiré de <em>KC Yom Yom</em>, <em>Haïku B1</em>, <em>Interviews B1</em>,{' '}
            <em>Black Jack (B1 / B2)</em> et de la presse japonaise.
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
              {lvl === 'ALL' ? 'Tous (8)' : lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Passage list */}
        <div className="lg:col-span-4 space-y-2.5">
          {visiblePassages.map((p) => {
            const active = p.id === passage.id
            const done = progress.completedReadingIds.includes(p.id)
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/70'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]">
                    {p.level}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-[var(--matcha-ok)]" />}
                </div>
                <div className="font-bold text-sm mt-1.5">{p.title}</div>
                <div className="font-jp text-xs text-[var(--indigo-aizome)] mt-0.5">
                  {p.titleJp}
                </div>
                <div className="text-[11px] text-[var(--text-ink-muted)] mt-1">
                  {p.sourceInspiration}
                </div>
              </button>
            )
          })}
        </div>

        {/* Reader */}
        <div className="lg:col-span-8 space-y-6">
          <section className="surface-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                  {passage.level} · {passage.sourceInspiration}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">{passage.title}</h2>
                <div className="font-jp text-base text-[var(--text-ink-muted)]">
                  {passage.titleJp}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5 text-xs font-semibold">
                  {[0.65, 0.85, 1.0].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSpeed(r)}
                      className={`px-2 py-1 rounded-md cursor-pointer ${
                        speed === r
                          ? 'bg-[var(--bg-surface)] text-[var(--indigo-aizome)] shadow-xs'
                          : 'text-[var(--text-ink-muted)]'
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleTogglePlayAll}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                >
                  {isPlayingAll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlayingAll ? 'Pause' : 'Écouter le texte'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowTranslations((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-semibold cursor-pointer"
                >
                  {showTranslations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showTranslations ? 'Masquer FR' : 'Traduction FR'}
                </button>
              </div>
            </div>

            {/* Paragraphs */}
            <div className="space-y-4">
              {passage.paragraphs.map((para, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition-colors ${
                    playingParaIdx === idx
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)]/50'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <JapaneseText
                    jp={para.jp}
                    reading={para.reading}
                    romaji={para.romaji}
                    showFurigana={settings.showFurigana}
                    showRomaji={settings.showRomaji}
                    showSpeak
                    ttsRate={speed}
                    size="md"
                  />
                  {showTranslations && (
                    <p className="text-sm text-[var(--text-ink-muted)] mt-2.5 pt-2 border-t border-[var(--border-subtle)]/60">
                      {para.fr}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Glossary */}
            <div className="surface-muted p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
                Lexique interactif du texte (cliquez pour inspecter & ajouter au SRS)
              </div>
              <div className="flex flex-wrap gap-2">
                {passage.glossary.map((g, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setActiveGlossary(g)
                      speakJapanese(g.reading, { rate: speed })
                    }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-jp font-semibold border cursor-pointer ${
                      activeGlossary?.surface === g.surface
                        ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                    }`}
                  >
                    {g.surface}
                  </button>
                ))}
              </div>

              {activeGlossary && (
                <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-jp font-bold text-base">
                      {activeGlossary.surface}{' '}
                      <span className="text-xs font-normal text-[var(--text-ink-muted)]">
                        （{activeGlossary.reading} · {activeGlossary.romaji}）
                      </span>
                    </div>
                    <div className="text-sm font-semibold mt-0.5">{activeGlossary.fr}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakJapanese(activeGlossary.reading, { rate: speed })}
                      className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[var(--indigo-aizome)]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAddGlossaryToSrs({
                          jp: activeGlossary.surface,
                          reading: activeGlossary.reading,
                          romaji: activeGlossary.romaji,
                          fr: activeGlossary.fr,
                          level: passage.level,
                          note: `Texte : ${passage.title}`,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--indigo-aizome)] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Ajouter au SRS
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Comprehension Questions */}
          <section className="surface-card p-5 space-y-4">
            <h3 className="text-base font-bold">Compréhension écrite & orale (3 questions)</h3>
            {passage.questions.map((q, idx) => (
              <div key={q.id} className="surface-muted p-4 space-y-2.5">
                <div className="text-sm font-bold">
                  {idx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const picked = answers[q.id] === optIdx
                    const isRight = optIdx === q.correctIndex
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-inset)]'
                    if (quizSubmitted) {
                      if (isRight) cls = 'border-[var(--matcha-ok)] bg-[var(--matcha-soft)] text-[var(--matcha-ok)] font-bold'
                      else if (picked) cls = 'border-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)]'
                    } else if (picked) {
                      cls = 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] font-semibold'
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: optIdx }))}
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
            {!quizSubmitted && (
              <button
                type="button"
                disabled={Object.keys(answers).length < passage.questions.length}
                onClick={handleSubmitQuiz}
                className="px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                Vérifier la compréhension
              </button>
            )}
          </section>

          {/* Sentence Builder */}
          <section className="surface-card p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Puzzle className="w-4 h-4 text-[var(--indigo-aizome)]" />
                Constructeur de phrase (Syntaxe japonaise SOV)
              </h3>
              <button
                type="button"
                onClick={resetBuilder}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-ink-muted)] hover:text-[var(--text-ink)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Réinitialiser
              </button>
            </div>
            <p className="text-sm font-medium">{passage.sentenceBuilderTarget.promptFr}</p>

            {/* Drop zone */}
            <div className="min-h-[56px] p-3 rounded-xl border-2 border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex flex-wrap gap-2 items-center">
              {placedTiles.length === 0 ? (
                <span className="text-xs text-[var(--text-ink-muted)]">
                  Cliquez sur les tuiles ci-dessous dans le bon ordre japonais…
                </span>
              ) : (
                placedTiles.map((t, i) => (
                  <button
                    key={`${t}-${i}`}
                    type="button"
                    onClick={() => handlePlacedRemove(t, i)}
                    className="px-3 py-1.5 rounded-lg bg-[var(--indigo-soft)] border border-[var(--indigo-aizome)] font-jp text-sm font-bold text-[var(--indigo-aizome)] cursor-pointer"
                  >
                    {t}
                  </button>
                ))
              )}
            </div>

            {/* Available tiles */}
            <div className="flex flex-wrap gap-2">
              {shuffledTiles.map((t, i) => (
                <button
                  key={`${t}-${i}`}
                  type="button"
                  onClick={() => handleTileClick(t, i)}
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--indigo-aizome)] font-jp text-sm font-semibold cursor-pointer"
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={shuffledTiles.length > 0}
                onClick={verifyBuilder}
                className="px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Vérifier l’ordre
              </button>
              {builderStatus === 'ok' && (
                <span className="text-xs font-bold text-[var(--matcha-ok)]">
                  ✓ Bravo ! {passage.sentenceBuilderTarget.romaji}
                </span>
              )}
              {builderStatus === 'err' && (
                <span className="text-xs font-bold text-[var(--vermilion-hanko)]">
                  Pas tout à fait — en japonais, le verbe va toujours à la fin !
                </span>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
