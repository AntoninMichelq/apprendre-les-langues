import React, { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  CheckCircle2,
  Layers,
  PenTool,
  Plus,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react'
import { DrawingCanvas } from '../components/DrawingCanvas'
import { JapaneseText } from '../components/JapaneseText'
import { KANJI_LIST, VOCAB_LIST } from '../data/kanjiVocabData'
import { LESSONS } from '../data/lessonsData'
import type {
  AppSettings,
  CefrLevel,
  CustomCard,
  KanjiEntry,
  SrsQuality,
  UserProgress,
} from '../types'
import { speakJapanese } from '../utils/speech'
import { getSrsStats, isDue, previewIntervals } from '../utils/srs'

interface KanjiSrsViewProps {
  progress: UserProgress
  settings: AppSettings
  onToggleSrsDirection: () => void
  onReviewCard: (cardId: string, quality: SrsQuality) => void
  onAddCardToSrs: (cardId: string, label: string) => void
  onAddBatchToSrs: (cardIds: string[], label: string) => void
  onCreateCustomCard: (card: Omit<CustomCard, 'id'>) => void
}

type HubTab = 'srs' | 'kanji' | 'vocab'

interface UnifiedCard {
  id: string
  jp: string
  reading: string
  romaji: string
  fr: string
  level: CefrLevel
  hint?: string
}

export const KanjiSrsView: React.FC<KanjiSrsViewProps> = ({
  progress,
  settings,
  onToggleSrsDirection,
  onReviewCard,
  onAddCardToSrs,
  onAddBatchToSrs,
  onCreateCustomCard,
}) => {
  const [tab, setTab] = useState<HubTab>('srs')
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKanji, setSelectedKanji] = useState<KanjiEntry | null>(null)
  const [flipped, setFlipped] = useState(false)

  // Custom card form
  const [newJp, setNewJp] = useState('')
  const [newReading, setNewReading] = useState('')
  const [newRomaji, setNewRomaji] = useState('')
  const [newFr, setNewFr] = useState('')
  const [newLevel, setNewLevel] = useState<CefrLevel>('B1')

  // Build unified card lookup from Kanji + Vocab + Lesson Vocab + Custom cards
  const allCardsMap = useMemo(() => {
    const map: Record<string, UnifiedCard> = {}
    for (const v of VOCAB_LIST) {
      map[v.id] = {
        id: v.id,
        jp: v.jp,
        reading: v.reading,
        romaji: v.romaji,
        fr: v.fr,
        level: v.level,
        hint: v.exampleJp,
      }
    }
    for (const lesson of LESSONS) {
      for (const v of lesson.vocab) {
        map[v.id] = {
          id: v.id,
          jp: v.jp,
          reading: v.reading,
          romaji: v.romaji,
          fr: v.fr,
          level: v.level,
          hint: v.exampleJp,
        }
      }
    }
    for (const k of KANJI_LIST) {
      map[k.id] = {
        id: k.id,
        jp: k.char,
        reading: [...k.kunyomi, ...k.onyomi].join(' · '),
        romaji: '',
        fr: k.meaningFr,
        level: k.level,
        hint: k.jukugo[0] ? `${k.jukugo[0].word} (${k.jukugo[0].fr})` : k.mnemonicFr,
      }
    }
    for (const c of progress.customCards) {
      map[c.id] = {
        id: c.id,
        jp: c.jp,
        reading: c.reading,
        romaji: c.romaji,
        fr: c.fr,
        level: c.level,
        hint: c.note,
      }
    }
    return map
  }, [progress.customCards])

  const srsStats = getSrsStats(progress.srsCards)

  const dueQueue = useMemo(() => {
    const now = Date.now()
    return Object.values(progress.srsCards)
      .filter((st) => isDue(st, now))
      .map((st) => ({ state: st, card: allCardsMap[st.id] }))
      .filter((item) => Boolean(item.card))
      .filter((item) => levelFilter === 'ALL' || item.card.level === levelFilter)
      .sort((a, b) => a.state.dueDate - b.state.dueDate)
  }, [progress.srsCards, allCardsMap, levelFilter])

  const activeItem = dueQueue[0]
  const intervals = activeItem ? previewIntervals(activeItem.state) : null

  const filteredKanji = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return KANJI_LIST.filter((k) => {
      if (levelFilter !== 'ALL' && k.level !== levelFilter) return false
      if (!q) return true
      return (
        k.char.includes(q) ||
        k.meaningFr.toLowerCase().includes(q) ||
        k.onyomi.some((o) => o.toLowerCase().includes(q)) ||
        k.kunyomi.some((ku) => ku.toLowerCase().includes(q))
      )
    })
  }, [levelFilter, searchQuery])

  const filteredVocab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return VOCAB_LIST.filter((v) => {
      if (levelFilter !== 'ALL' && v.level !== levelFilter) return false
      if (!q) return true
      return (
        v.jp.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.fr.toLowerCase().includes(q)
      )
    })
  }, [levelFilter, searchQuery])

  const handleGrade = (q: SrsQuality) => {
    if (!activeItem) return
    onReviewCard(activeItem.card.id, q)
    setFlipped(false)
  }

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newJp.trim() || !newFr.trim()) return
    onCreateCustomCard({
      jp: newJp.trim(),
      reading: newReading.trim() || newJp.trim(),
      romaji: newRomaji.trim(),
      fr: newFr.trim(),
      level: newLevel,
    })
    setNewJp('')
    setNewReading('')
    setNewRomaji('')
    setNewFr('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Atelier Kanji & Répétition Espacée (SM-2)</h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            100 Kanji essentiels (A1→B2) avec tracé tactile, 162 mots clés et moteur de
            mémorisation espacée SM-2.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-lg bg-[var(--yuzu-soft)] text-[var(--yuzu-due)]">
            À revoir : {srsStats.dueCount}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[var(--matcha-soft)] text-[var(--matcha-ok)]">
            Acquises (≥21j) : {srsStats.matureCount}
          </span>
        </div>
      </div>

      {/* Hub tabs & Level filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'srs', label: `Révision SRS (${dueQueue.length})` },
              { id: 'kanji', label: 'Atelier 100 Kanji' },
              { id: 'vocab', label: 'Vocabulaire & Mes cartes' },
            ] as { id: HubTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['ALL', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
              }`}
            >
              {lvl === 'ALL' ? 'Tous' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: SRS SM-2 */}
      {tab === 'srs' && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleSrsDirection}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-[var(--indigo-aizome)]" />
              Sens : {settings.srsDirection === 'jp-fr' ? 'Japonais → Français' : 'Français → Japonais'}
            </button>

            <span className="text-xs text-[var(--text-ink-muted)]">
              {dueQueue.length} carte(s) due(s) dans ce filtre
            </span>
          </div>

          {activeItem ? (
            <div className="surface-card p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between text-xs text-[var(--text-ink-muted)]">
                <span className="px-2 py-0.5 rounded bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] font-bold">
                  {activeItem.card.level}
                </span>
                <span>
                  Répétitions : {activeItem.state.repetition} · Facilité :{' '}
                  {activeItem.state.easeFactor.toFixed(2)}
                </span>
              </div>

              {/* Card Front */}
              <div className="text-center py-4 space-y-3">
                {settings.srsDirection === 'jp-fr' ? (
                  <>
                    <div className="font-jp text-4xl sm:text-5xl font-bold">
                      {activeItem.card.jp}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakJapanese(
                          activeItem.card.reading.split('·')[0].trim() || activeItem.card.jp,
                          { rate: settings.ttsRate }
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[var(--indigo-aizome)]" />
                      Écouter
                    </button>
                  </>
                ) : (
                  <div className="text-2xl sm:text-3xl font-extrabold">
                    {activeItem.card.fr}
                  </div>
                )}
              </div>

              {!flipped ? (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(true)
                      if (settings.srsDirection === 'fr-jp') {
                        speakJapanese(
                          activeItem.card.reading.split('·')[0].trim() || activeItem.card.jp,
                          { rate: settings.ttsRate }
                        )
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer hover:opacity-95"
                  >
                    Afficher la réponse
                  </button>
                </div>
              ) : (
                <div className="space-y-5 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="text-center space-y-2">
                    {settings.srsDirection === 'jp-fr' ? (
                      <>
                        {activeItem.card.reading && (
                          <div className="font-jp text-base text-[var(--text-ink-muted)]">
                            {activeItem.card.reading}
                          </div>
                        )}
                        {activeItem.card.romaji && (
                          <div className="text-xs font-mono-code text-[var(--indigo-aizome)]">
                            {activeItem.card.romaji}
                          </div>
                        )}
                        <div className="text-2xl font-extrabold pt-1">{activeItem.card.fr}</div>
                      </>
                    ) : (
                      <JapaneseText
                        jp={activeItem.card.jp}
                        reading={activeItem.card.reading}
                        romaji={activeItem.card.romaji}
                        showFurigana={settings.showFurigana}
                        showRomaji={settings.showRomaji}
                        showSpeak
                        ttsRate={settings.ttsRate}
                        size="xl"
                        className="inline-block text-left"
                      />
                    )}
                    {activeItem.card.hint && (
                      <div className="text-xs text-[var(--text-ink-muted)] pt-1">
                        Exemple / indice : <span className="font-jp">{activeItem.card.hint}</span>
                      </div>
                    )}
                  </div>

                  {intervals && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(
                        [
                          { q: 1 as SrsQuality, label: 'À revoir', tone: 'bg-[var(--vermilion-soft)] text-[var(--vermilion-hanko)] border-[var(--vermilion-hanko)]/40' },
                          { q: 2 as SrsQuality, label: 'Difficile', tone: 'bg-[var(--yuzu-soft)] text-[var(--yuzu-due)] border-[var(--yuzu-due)]/40' },
                          { q: 3 as SrsQuality, label: 'Bien', tone: 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border-[var(--indigo-aizome)]/40' },
                          { q: 4 as SrsQuality, label: 'Facile', tone: 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)] border-[var(--matcha-ok)]/40' },
                        ]
                      ).map((btn) => (
                        <button
                          key={btn.q}
                          type="button"
                          onClick={() => handleGrade(btn.q)}
                          className={`p-3 rounded-xl border text-center cursor-pointer transition-transform hover:scale-[1.02] ${btn.tone}`}
                        >
                          <div className="text-sm font-bold">{btn.label}</div>
                          <div className="text-[11px] opacity-85 mt-0.5">
                            {intervals[btn.q]}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="surface-card p-8 text-center space-y-4">
              <Sparkles className="w-10 h-10 text-[var(--matcha-ok)] mx-auto" />
              <h2 className="text-xl font-bold">Aucune carte due pour le moment !</h2>
              <p className="text-sm text-[var(--text-ink-muted)] max-w-md mx-auto">
                Ajoutez de nouveaux kanji ou mots de vocabulaire A1→B2 pour élargir votre file SM-2.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onAddBatchToSrs(
                      VOCAB_LIST.filter((v) => v.level === (levelFilter === 'ALL' ? 'A1' : levelFilter))
                        .slice(0, 10)
                        .map((v) => v.id),
                      `10 mots ${levelFilter === 'ALL' ? 'A1' : levelFilter}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Ajouter 10 mots {levelFilter === 'ALL' ? 'A1' : levelFilter} au SRS
                </button>
                <button
                  type="button"
                  onClick={() => setTab('kanji')}
                  className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold cursor-pointer"
                >
                  Parcourir les 100 Kanji
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KANJI GRID */}
      {tab === 'kanji' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-[var(--text-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un kanji, un sens FR ou une lecture..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm outline-none focus:border-[var(--indigo-aizome)]"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                onAddBatchToSrs(
                  filteredKanji.slice(0, 10).map((k) => k.id),
                  '10 kanji affichés'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border border-[var(--indigo-aizome)]/30 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Ajouter 10 kanji affichés au SRS
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {filteredKanji.map((k) => {
              const inSrs = Boolean(progress.srsCards[k.id])
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setSelectedKanji(k)}
                  className="surface-card p-3.5 text-left hover:border-[var(--indigo-aizome)] transition-all cursor-pointer relative"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-ink-muted)]">
                    <span>{k.level}</span>
                    {inSrs && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--matcha-ok)]" />}
                  </div>
                  <div className="font-jp-serif text-4xl font-bold text-center my-2">
                    {k.char}
                  </div>
                  <div className="text-xs font-semibold text-center truncate">{k.meaningFr}</div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* TAB 3: VOCAB & CUSTOM CARDS */}
      {tab === 'vocab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[var(--text-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrer les 162 mots (japonais, romaji ou français)..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm outline-none focus:border-[var(--indigo-aizome)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredVocab.map((v) => {
                const inSrs = Boolean(progress.srsCards[v.id])
                return (
                  <div key={v.id} className="surface-card p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)]">
                        {v.level} · {v.category}
                      </span>
                      <button
                        type="button"
                        disabled={inSrs}
                        onClick={() => onAddCardToSrs(v.id, v.jp)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded cursor-pointer ${
                          inSrs
                            ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                            : 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]'
                        }`}
                      >
                        {inSrs ? '✓ En SRS' : '+ SRS'}
                      </button>
                    </div>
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
                    <div className="text-sm font-bold">{v.fr}</div>
                    <div className="text-xs text-[var(--text-ink-muted)] font-jp border-t border-[var(--border-subtle)]/60 pt-2">
                      {v.exampleJp} — {v.exampleFr}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right column: Create custom flashcard */}
          <form onSubmit={handleCreateCustom} className="lg:col-span-4 surface-card p-5 space-y-3.5 sticky top-20">
            <h2 className="text-base font-bold">Créer une carte SRS personnelle</h2>
            <p className="text-xs text-[var(--text-ink-muted)]">
              Ajoutez vos propres expressions tirées d’animés, de romans ou de Minato.
            </p>
            <input
              type="text"
              required
              value={newJp}
              onChange={(e) => setNewJp(e.target.value)}
              placeholder="Japonais (ex : 覚悟)"
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-jp"
            />
            <input
              type="text"
              value={newReading}
              onChange={(e) => setNewReading(e.target.value)}
              placeholder="Lecture hiragana (ex : かくご)"
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-jp"
            />
            <input
              type="text"
              value={newRomaji}
              onChange={(e) => setNewRomaji(e.target.value)}
              placeholder="Romaji (ex : kakugo)"
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-mono-code"
            />
            <input
              type="text"
              required
              value={newFr}
              onChange={(e) => setNewFr(e.target.value)}
              placeholder="Traduction française"
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
            />
            <select
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value as CefrLevel)}
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
            >
              <option value="A1">Niveau A1</option>
              <option value="A2">Niveau A2</option>
              <option value="B1">Niveau B1</option>
              <option value="B2">Niveau B2</option>
            </select>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Créer & mettre en révision
            </button>

            {progress.customCards.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="text-xs font-bold text-[var(--text-ink-muted)]">
                  Mes cartes ({progress.customCards.length})
                </div>
                {progress.customCards.slice(0, 6).map((c) => (
                  <div key={c.id} className="text-xs flex justify-between surface-muted px-2.5 py-1.5">
                    <span className="font-jp font-bold">{c.jp}</span>
                    <span className="text-[var(--text-ink-muted)] truncate ml-2">{c.fr}</span>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
      )}

      {/* Kanji Detail Modal */}
      {selectedKanji && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="surface-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-[var(--indigo-soft)] border border-[var(--indigo-aizome)]/30 flex items-center justify-center font-jp-serif text-5xl font-bold text-[var(--indigo-aizome)]">
                  {selectedKanji.char}
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                    {selectedKanji.level} · {selectedKanji.strokes} traits · Clé {selectedKanji.radical}
                  </div>
                  <h2 className="text-2xl font-extrabold">{selectedKanji.meaningFr}</h2>
                  <div className="text-xs text-[var(--text-ink-muted)] mt-1 font-jp">
                    On’yomi : {selectedKanji.onyomi.join('・') || '—'} | Kun’yomi :{' '}
                    {selectedKanji.kunyomi.join('・') || '—'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKanji(null)}
                className="p-1.5 rounded-lg hover:bg-[var(--bg-surface-muted)] cursor-pointer"
                aria-label="Fermer la fiche kanji"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="surface-muted p-4 text-sm">
              <span className="font-bold text-[var(--indigo-aizome)]">Mnémotechnique : </span>
              {selectedKanji.mnemonicFr}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-ink-muted)]">
                  Mots composés (熟語 Jukugo)
                </div>
                {selectedKanji.jukugo.map((j, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-jp font-bold text-base">
                        {j.word}{' '}
                        <span className="text-xs font-normal text-[var(--text-ink-muted)]">
                          ({j.reading})
                        </span>
                      </div>
                      <div className="text-xs text-[var(--text-ink-muted)]">{j.fr}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(j.reading, { rate: settings.ttsRate })}
                      className="p-2 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  disabled={Boolean(progress.srsCards[selectedKanji.id])}
                  onClick={() => onAddCardToSrs(selectedKanji.id, selectedKanji.char)}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--indigo-aizome)] text-white text-sm font-bold disabled:bg-[var(--matcha-ok)] cursor-pointer"
                >
                  {progress.srsCards[selectedKanji.id] ? '✓ Déjà dans votre SRS' : '+ Ajouter ce kanji au SRS'}
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-ink-muted)] flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5" />
                  Pratique du tracé
                </div>
                <DrawingCanvas ghostChar={selectedKanji.char} size={220} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
