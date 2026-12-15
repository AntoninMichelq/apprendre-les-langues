import React from 'react'
import { Volume2 } from 'lucide-react'
import type { RubySegment } from '../types'
import { speakJapanese } from '../utils/speech'

interface JapaneseTextProps {
  jp: string
  reading?: string
  romaji?: string
  segments?: RubySegment[]
  showFurigana: boolean
  showRomaji: boolean
  showSpeak?: boolean
  ttsRate?: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<JapaneseTextProps['size']>, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-base leading-relaxed',
  lg: 'text-lg md:text-xl leading-relaxed',
  xl: 'text-2xl md:text-3xl leading-snug',
}

export const JapaneseText: React.FC<JapaneseTextProps> = ({
  jp,
  reading,
  romaji,
  segments,
  showFurigana,
  showRomaji,
  showSpeak = false,
  ttsRate = 0.92,
  size = 'md',
  className = '',
}) => {
  const hasReadingDiff = Boolean(reading && reading !== jp)

  return (
    <div className={`group ${className}`}>
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          {showFurigana && !segments && hasReadingDiff && (
            <div className="font-jp text-xs text-[var(--text-ink-muted)] mb-0.5 tracking-wide">
              {reading}
            </div>
          )}

          <div className={`font-jp font-medium text-[var(--text-ink)] ${SIZE_CLASSES[size]}`}>
            {segments && segments.length > 0 ? (
              segments.map((seg, i) =>
                seg.reading ? (
                  <ruby key={i}>
                    {seg.text}
                    {showFurigana && <rt>{seg.reading}</rt>}
                  </ruby>
                ) : (
                  <span key={i}>{seg.text}</span>
                )
              )
            ) : (
              jp
            )}
          </div>

          {showRomaji && romaji && (
            <div className="text-xs font-mono-code text-[var(--indigo-aizome)] mt-1 opacity-90">
              {romaji}
            </div>
          )}
        </div>

        {showSpeak && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              speakJapanese(reading || jp, { rate: ttsRate })
            }}
            title="Écouter la prononciation japonaise"
            className="shrink-0 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--indigo-soft)] hover:border-[var(--indigo-aizome)] text-[var(--indigo-aizome)] transition-colors cursor-pointer"
            aria-label={`Écouter ${jp}`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
