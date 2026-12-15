export interface SpeakOptions {
  rate?: number
  onEnd?: () => void
  onError?: () => void
}

let activeSequenceCancelled = false

function pickVoiceForLang(lang: string): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null
  }
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null

  const normalized = lang.toLowerCase()
  const baseLang = normalized.split('-')[0]

  const exactMatches = voices.filter((v) => v.lang.toLowerCase() === normalized)
  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(baseLang))
  const pool = exactMatches.length > 0 ? exactMatches : prefixMatches
  if (!pool.length) return null

  return (
    pool.find((v) =>
      /nanami|keita|kyoko|google|natural|neural|online|helena|laura|sunhi|injoon|irina|dmitry|xiaoxiao|yunxi/i.test(
        v.name
      )
    ) ||
    pool.find((v) => v.localService) ||
    pool[0]
  )
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices()
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    window.speechSynthesis.getVoices()
  })
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function hasVoiceForLang(lang: string): boolean {
  if (!isSpeechSupported()) return false
  const base = lang.toLowerCase().split('-')[0]
  const voices = window.speechSynthesis.getVoices()
  return voices.some((v) => v.lang.toLowerCase().startsWith(base))
}

export function hasJapaneseVoice(): boolean {
  return hasVoiceForLang('ja-JP')
}

export function stopSpeaking(): void {
  activeSequenceCancelled = true
  if (!isSpeechSupported()) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // Ignore browser speech synthesis cancellation quirks
  }
}

export function speakText(text: string, lang: string, options: SpeakOptions = {}): void {
  if (!isSpeechSupported() || !text.trim()) {
    options.onEnd?.()
    return
  }

  stopSpeaking()
  activeSequenceCancelled = false

  try {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = options.rate ?? 0.92
    utterance.pitch = 1.0

    const voice = pickVoiceForLang(lang)
    if (voice) {
      utterance.voice = voice
    }

    utterance.onend = () => {
      options.onEnd?.()
    }
    utterance.onerror = () => {
      options.onError?.()
      options.onEnd?.()
    }

    window.speechSynthesis.speak(utterance)
  } catch {
    options.onError?.()
    options.onEnd?.()
  }
}

export function playTextSequence(
  lines: string[],
  lang: string,
  rate: number,
  onLineChange: (index: number) => void,
  onDone: () => void
): () => void {
  stopSpeaking()
  activeSequenceCancelled = false

  if (!isSpeechSupported() || lines.length === 0) {
    onDone()
    return () => {}
  }

  let index = 0

  const next = () => {
    if (activeSequenceCancelled || index >= lines.length) {
      onLineChange(-1)
      onDone()
      return
    }

    const currentIdx = index
    onLineChange(currentIdx)
    const text = lines[currentIdx]
    index += 1

    try {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = rate
      const voice = pickVoiceForLang(lang)
      if (voice) utterance.voice = voice

      utterance.onend = () => {
        if (!activeSequenceCancelled) {
          setTimeout(next, 320)
        }
      }
      utterance.onerror = () => {
        if (!activeSequenceCancelled) {
          setTimeout(next, 150)
        }
      }
      window.speechSynthesis.speak(utterance)
    } catch {
      onLineChange(-1)
      onDone()
    }
  }

  next()

  return () => {
    stopSpeaking()
    onLineChange(-1)
  }
}

export function speakJapanese(text: string, options: SpeakOptions = {}): void {
  speakText(text, 'ja-JP', options)
}

export function playSequence(
  lines: string[],
  rate: number,
  onLineChange: (index: number) => void,
  onDone: () => void
): () => void {
  return playTextSequence(lines, 'ja-JP', rate, onLineChange, onDone)
}
