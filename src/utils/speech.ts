export interface SpeakOptions {
  rate?: number
  onEnd?: () => void
  onError?: () => void
}

let playbackToken = 0
let sharedAudio: HTMLAudioElement | null = null
let activeUtterance: SpeechSynthesisUtterance | null = null
let activeTimerId: number | null = null
let activeIntervalId: number | null = null
let hadRecentSpeechCancel = false

function clearTimers(): void {
  if (activeTimerId !== null) {
    window.clearTimeout(activeTimerId)
    activeTimerId = null
  }
  if (activeIntervalId !== null) {
    window.clearInterval(activeIntervalId)
    activeIntervalId = null
  }
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null
  }
  if (!sharedAudio) {
    sharedAudio = new Audio()
    sharedAudio.preload = 'auto'
    const audioAny = sharedAudio as HTMLAudioElement & { preservesPitch?: boolean }
    if ('preservesPitch' in audioAny) {
      audioAny.preservesPitch = true
    }
  }
  return sharedAudio
}

function toGoogleTtsLang(lang: string): string {
  const normalized = lang.trim().toLowerCase()
  if (normalized === 'zh' || normalized.startsWith('zh-cn') || normalized.startsWith('zh_cn')) {
    return 'zh-CN'
  }
  if (normalized.startsWith('ja')) return 'ja'
  if (normalized.startsWith('es')) return 'es'
  if (normalized.startsWith('ko')) return 'ko'
  if (normalized.startsWith('ru')) return 'ru'
  if (normalized.startsWith('zh')) return 'zh-CN'
  return normalized.split('-')[0] || 'ja'
}

function pushWithCharLimit(target: string[], piece: string, maxLen: number): void {
  const trimmed = piece.trim()
  if (!trimmed) return
  if (trimmed.length <= maxLen) {
    target.push(trimmed)
    return
  }

  // Try splitting by whitespace first for spaced languages (ES, RU, KO).
  if (trimmed.includes(' ')) {
    const words = trimmed.split(/\s+/)
    let current = ''
    for (const word of words) {
      if (!current) {
        if (word.length <= maxLen) {
          current = word
        } else {
          for (let i = 0; i < word.length; i += maxLen) {
            target.push(word.slice(i, i + maxLen))
          }
        }
      } else if (current.length + 1 + word.length <= maxLen) {
        current += ' ' + word
      } else {
        target.push(current)
        current = ''
        if (word.length <= maxLen) {
          current = word
        } else {
          for (let i = 0; i < word.length; i += maxLen) {
            target.push(word.slice(i, i + maxLen))
          }
        }
      }
    }
    if (current) target.push(current)
    return
  }

  // Fallback for unspaced scripts (Japanese / Chinese).
  for (let i = 0; i < trimmed.length; i += maxLen) {
    target.push(trimmed.slice(i, i + maxLen))
  }
}

export function splitIntoTtsChunks(raw: string, maxLen = 150): string[] {
  const cleaned = raw.replace(/\s+/g, ' ').trim()
  if (!cleaned) return []
  if (cleaned.length <= maxLen) return [cleaned]

  const sentences = cleaned
    .split(/(?<=[。！？!?])|(?<=[.;:])(?=\s|$)/)
    .map((s) => s.trim())
    .filter(Boolean)

  const chunks: string[] = []
  let buffer = ''

  const flushBuffer = () => {
    if (buffer.trim()) {
      chunks.push(buffer.trim())
      buffer = ''
    }
  }

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      flushBuffer()
      const clauses = sentence
        .split(/(?<=[、,，；])/)
        .map((c) => c.trim())
        .filter(Boolean)
      for (const clause of clauses) {
        if (clause.length > maxLen) {
          flushBuffer()
          pushWithCharLimit(chunks, clause, maxLen)
        } else if (!buffer) {
          buffer = clause
        } else if (buffer.length + 1 + clause.length <= maxLen) {
          buffer += ' ' + clause
        } else {
          flushBuffer()
          buffer = clause
        }
      }
      flushBuffer()
    } else if (!buffer) {
      buffer = sentence
    } else if (buffer.length + 1 + sentence.length <= maxLen) {
      buffer += ' ' + sentence
    } else {
      flushBuffer()
      buffer = sentence
    }
  }
  flushBuffer()

  return chunks
}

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
  return typeof window !== 'undefined'
}

export function hasVoiceForLang(lang: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  const base = lang.toLowerCase().split('-')[0]
  const voices = window.speechSynthesis.getVoices()
  return voices.some((v) => v.lang.toLowerCase().startsWith(base))
}

export function hasJapaneseVoice(): boolean {
  return hasVoiceForLang('ja-JP')
}

export function stopSpeaking(): void {
  playbackToken += 1
  if (typeof window === 'undefined') return
  clearTimers()

  if (sharedAudio) {
    sharedAudio.onended = null
    sharedAudio.onerror = null
    sharedAudio.onplaying = null
    try {
      sharedAudio.pause()
      sharedAudio.removeAttribute('src')
      sharedAudio.load()
    } catch {
      // Ignore HTMLAudio cleanup quirks
    }
  }

  if (activeUtterance) {
    activeUtterance.onstart = null
    activeUtterance.onend = null
    activeUtterance.onerror = null
    activeUtterance = null
  }
  if ('speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        hadRecentSpeechCancel = true
        window.speechSynthesis.cancel()
      }
    } catch {
      // Ignore browser speech synthesis cancellation quirks
    }
  }
}

function playSingleAudioUrl(
  url: string,
  rate: number,
  token: number
): Promise<boolean> {
  const audio = getSharedAudio()
  if (!audio || token !== playbackToken) {
    return Promise.resolve(false)
  }

  return new Promise<boolean>((resolve) => {
    let settled = false
    let stallTimer: number | null = null

    const cleanup = () => {
      if (stallTimer !== null) {
        window.clearTimeout(stallTimer)
        stallTimer = null
      }
      audio.onended = null
      audio.onerror = null
      audio.onplaying = null
    }

    const finish = (ok: boolean) => {
      if (settled) return
      settled = true
      cleanup()
      resolve(ok)
    }

    audio.onplaying = () => {
      if (stallTimer !== null) {
        window.clearTimeout(stallTimer)
        stallTimer = null
      }
    }
    audio.onended = () => finish(token === playbackToken)
    audio.onerror = () => finish(false)

    // Abort if network stalls before starting playback.
    stallTimer = window.setTimeout(() => {
      if (!settled && audio.paused) {
        try {
          audio.pause()
        } catch {
          // Ignore pause error
        }
        finish(false)
      }
    }, 7000)

    try {
      audio.pause()
      audio.src = url
      audio.playbackRate = Math.min(2, Math.max(0.5, rate))
      audio.load()
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          finish(false)
        })
      }
    } catch {
      finish(false)
    }
  })
}

async function playChunkViaAudio(
  chunk: string,
  tl: string,
  rate: number,
  token: number
): Promise<boolean> {
  if (token !== playbackToken) return false
  const encoded = encodeURIComponent(chunk)
  const endpoints = [
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(tl)}&q=${encoded}`,
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encoded}`,
  ]

  for (const url of endpoints) {
    if (token !== playbackToken) return false
    const ok = await playSingleAudioUrl(url, rate, token)
    if (ok) return true
    if (token !== playbackToken) return false
  }
  return false
}

async function playChunkViaWebSpeech(
  chunk: string,
  lang: string,
  rate: number,
  token: number
): Promise<boolean> {
  if (
    token !== playbackToken ||
    typeof window === 'undefined' ||
    !('speechSynthesis' in window)
  ) {
    return false
  }

  // Work around Chromium bug where speak() immediately after cancel() is silently dropped.
  if (hadRecentSpeechCancel) {
    hadRecentSpeechCancel = false
    await new Promise<void>((resolve) => {
      activeTimerId = window.setTimeout(() => {
        activeTimerId = null
        resolve()
      }, 50)
    })
  }

  if (token !== playbackToken) return false

  return new Promise<boolean>((resolve) => {
    let settled = false
    let started = false
    let startWatchdog: number | null = null

    const finish = (ok: boolean) => {
      if (settled) return
      settled = true
      if (startWatchdog !== null) {
        window.clearTimeout(startWatchdog)
        startWatchdog = null
      }
      clearTimers()
      if (activeUtterance) {
    activeUtterance.onstart = null
    activeUtterance.onend = null
    activeUtterance.onerror = null
    activeUtterance = null
  }
      resolve(ok)
    }

    try {
      const utterance = new SpeechSynthesisUtterance(chunk)
      activeUtterance = utterance
      utterance.lang = lang
      utterance.rate = Math.min(2, Math.max(0.5, rate))
      utterance.pitch = 1.0

      const voice = pickVoiceForLang(lang)
      if (voice) {
        utterance.voice = voice
      }

      utterance.onstart = () => {
        started = true
        if (startWatchdog !== null) {
          window.clearTimeout(startWatchdog)
          startWatchdog = null
        }
      }
      utterance.onend = () => finish(token === playbackToken)
      utterance.onerror = () => finish(false)

      // Chrome 10s utterance cutoff keepalive
      activeIntervalId = window.setInterval(() => {
        if (token !== playbackToken || settled) {
          clearTimers()
          return
        }
        try {
          if (window.speechSynthesis.speaking) {
            window.speechSynthesis.pause()
            window.speechSynthesis.resume()
          }
        } catch {
          // Ignore resume quirks
        }
      }, 10_000)

      // Watchdog if Windows SAPI / browser refuses to start utterance
      startWatchdog = window.setTimeout(() => {
        if (!started && !settled) {
          try {
            window.speechSynthesis.cancel()
          } catch {
            // Ignore cancel quirks
          }
          finish(false)
        }
      }, 3000)

      window.speechSynthesis.speak(utterance)
    } catch {
      finish(false)
    }
  })
}

async function playChunkWithFallback(
  chunk: string,
  lang: string,
  rate: number,
  token: number
): Promise<boolean> {
  if (token !== playbackToken) return false
  const tl = toGoogleTtsLang(lang)
  const audioOk = await playChunkViaAudio(chunk, tl, rate, token)
  if (audioOk || token !== playbackToken) return audioOk
  return playChunkViaWebSpeech(chunk, lang, rate, token)
}

function waitCancellable(ms: number, token: number): Promise<boolean> {
  if (token !== playbackToken) return Promise.resolve(false)
  return new Promise<boolean>((resolve) => {
    activeTimerId = window.setTimeout(() => {
      activeTimerId = null
      resolve(token === playbackToken)
    }, ms)
  })
}

export function speakText(text: string, lang: string, options: SpeakOptions = {}): void {
  stopSpeaking()
  const token = playbackToken

  const chunks = splitIntoTtsChunks(text)
  if (!isSpeechSupported() || chunks.length === 0) {
    options.onEnd?.()
    return
  }

  const rate = options.rate ?? 0.92

  void (async () => {
    let anyFailed = false
    for (const chunk of chunks) {
      if (token !== playbackToken) return
      const ok = await playChunkWithFallback(chunk, lang, rate, token)
      if (token !== playbackToken) return
      if (!ok) anyFailed = true
    }

    if (token !== playbackToken) return
    if (anyFailed) {
      options.onError?.()
    }
    options.onEnd?.()
  })()
}

export function playTextSequence(
  lines: string[],
  lang: string,
  rate: number,
  onLineChange: (index: number) => void,
  onDone: () => void
): () => void {
  stopSpeaking()
  const token = playbackToken

  if (!isSpeechSupported() || lines.length === 0) {
    onLineChange(-1)
    onDone()
    return () => {}
  }

  void (async () => {
    for (let i = 0; i < lines.length; i += 1) {
      if (token !== playbackToken) return
      onLineChange(i)

      const chunks = splitIntoTtsChunks(lines[i])
      for (const chunk of chunks) {
        if (token !== playbackToken) return
        await playChunkWithFallback(chunk, lang, rate, token)
        if (token !== playbackToken) return
      }

      if (i < lines.length - 1) {
        const keepGoing = await waitCancellable(260, token)
        if (!keepGoing) return
      }
    }

    if (token !== playbackToken) return
    onLineChange(-1)
    onDone()
  })()

  return () => {
    if (token === playbackToken) {
      stopSpeaking()
    }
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
