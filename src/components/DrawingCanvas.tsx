import React, { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, RotateCcw, Trash2 } from 'lucide-react'

interface DrawingCanvasProps {
  ghostChar: string
  size?: number
}

interface StrokePoint {
  x: number
  y: number
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ ghostChar, size = 240 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [strokes, setStrokes] = useState<StrokePoint[][]>([])
  const currentStrokeRef = useRef<StrokePoint[]>([])
  const isDrawingRef = useRef(false)
  const [showGhost, setShowGhost] = useState(true)

  // Clear strokes when target character changes
  useEffect(() => {
    setStrokes([])
    currentStrokeRef.current = []
    isDrawingRef.current = false
  }, [ghostChar])

  const redraw = (allStrokes: StrokePoint[][], liveStroke?: StrokePoint[]) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
      canvas.width = size * dpr
      canvas.height = size * dpr
    }

    ctx.save()
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, size, size)

    const isDark = document.documentElement.classList.contains('dark')
    const strokeColor = isDark ? '#EDEBE4' : '#171A1F'

    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(6, Math.round(size * 0.036))
    ctx.strokeStyle = strokeColor

    const renderPath = (pts: StrokePoint[]) => {
      if (pts.length === 0) return
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      if (pts.length === 1) {
        ctx.lineTo(pts[0].x + 0.01, pts[0].y + 0.01)
      } else {
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y)
        }
      }
      ctx.stroke()
    }

    allStrokes.forEach(renderPath)
    if (liveStroke && liveStroke.length > 0) {
      renderPath(liveStroke)
    }

    ctx.restore()
  }

  useEffect(() => {
    redraw(strokes)
  }, [strokes, size])

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * size,
      y: ((e.clientY - rect.top) / rect.height) * size,
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    const pt = getCoords(e)
    currentStrokeRef.current = [pt]
    redraw(strokes, currentStrokeRef.current)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const pt = getCoords(e)
    currentStrokeRef.current.push(pt)
    redraw(strokes, currentStrokeRef.current)
  }

  const finishStroke = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    if (currentStrokeRef.current.length > 0) {
      const finalized = [...currentStrokeRef.current]
      currentStrokeRef.current = []
      setStrokes((prev) => [...prev, finalized])
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-xl border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden select-none shadow-inner"
        style={{ width: size, height: size }}
      >
        {/* Japanese 田 quadrant grid */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 pointer-events-none opacity-45"
        >
          <line
            x1={size / 2}
            y1={0}
            x2={size / 2}
            y2={size}
            stroke="currentColor"
            strokeDasharray="4 4"
            className="text-[var(--text-ink-muted)]"
          />
          <line
            x1={0}
            y1={size / 2}
            x2={size}
            y2={size / 2}
            stroke="currentColor"
            strokeDasharray="4 4"
            className="text-[var(--text-ink-muted)]"
          />
          <line
            x1={0}
            y1={0}
            x2={size}
            y2={size}
            stroke="currentColor"
            strokeDasharray="2 6"
            className="text-[var(--border-subtle)]"
          />
          <line
            x1={size}
            y1={0}
            x2={0}
            y2={size}
            stroke="currentColor"
            strokeDasharray="2 6"
            className="text-[var(--border-subtle)]"
          />
        </svg>

        {/* Ghost character guide */}
        {showGhost && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none font-jp-serif text-[var(--text-ink-muted)] opacity-20"
            style={{ fontSize: Math.round(size * 0.64) }}
          >
            {ghostChar}
          </div>
        )}

        <canvas
          ref={canvasRef}
          style={{ width: size, height: size, touchAction: 'none' }}
          className="relative z-10 cursor-crosshair block"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap justify-center">
        <button
          type="button"
          onClick={() => setShowGhost((g) => !g)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] cursor-pointer transition-colors"
        >
          {showGhost ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showGhost ? 'Masquer modèle' : 'Afficher modèle'}
        </button>

        <button
          type="button"
          onClick={() => setStrokes((prev) => prev.slice(0, -1))}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-inset)] disabled:opacity-40 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Annuler trait
        </button>

        <button
          type="button"
          onClick={() => setStrokes([])}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--vermilion-hanko)] bg-[var(--vermilion-soft)] hover:opacity-90 disabled:opacity-40 cursor-pointer transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Effacer
        </button>
      </div>
    </div>
  )
}
