import { useRef, useState, useCallback } from 'react'

interface SwipeState {
  x: number
  y: number
  rotation: number
  opacity: number
  swiping: boolean
  leaving: boolean
}

interface UseSwipeOptions {
  threshold?: number
  onDismiss: () => void
}

const INITIAL: SwipeState = { x: 0, y: 0, rotation: 0, opacity: 1, swiping: false, leaving: false }

export function useSwipe({ threshold = 120, onDismiss }: UseSwipeOptions) {
  const [state, setState] = useState<SwipeState>(INITIAL)
  const startPos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })
  const swiping = useRef(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId)
    startPos.current = { x: e.clientX, y: e.clientY }
    swiping.current = true
    setState((s) => ({ ...s, swiping: true }))
  }, [])

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!swiping.current) return
    const dx = e.clientX - startPos.current.x
    const dy = e.clientY - startPos.current.y
    currentPos.current = { x: dx, y: dy }
    const rotation = dx * 0.08
    const distance = Math.sqrt(dx * dx + dy * dy)
    const opacity = Math.max(0.2, 1 - distance / (threshold * 2.5))
    setState({ x: dx, y: dy, rotation, opacity, swiping: true, leaving: false })
  }, [threshold])

  const onPointerUp = useCallback(() => {
    if (!swiping.current) return
    swiping.current = false
    const { x, y } = currentPos.current
    const distance = Math.sqrt(x * x + y * y)
    if (distance > threshold) {
      const angle = Math.atan2(y, x)
      const flyX = Math.cos(angle) * 1500
      const flyY = Math.sin(angle) * 1500
      setState((s) => ({ ...s, x: flyX, y: flyY, opacity: 0, swiping: false, leaving: true }))
      setTimeout(() => {
        onDismiss()
        setState(INITIAL)
        currentPos.current = { x: 0, y: 0 }
      }, 300)
    } else {
      setState(INITIAL)
      currentPos.current = { x: 0, y: 0 }
    }
  }, [threshold, onDismiss])

  const style: React.CSSProperties = {
    transform: `translate(${state.x}px, ${state.y}px) rotate(${state.rotation}deg)`,
    opacity: state.opacity,
    transition: state.swiping ? 'none' : 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease',
    touchAction: 'none',
    willChange: 'transform',
    cursor: 'grab',
  }

  return {
    cardRef,
    style,
    handlers: { onPointerDown, onPointerMove, onPointerUp },
    isLeaving: state.leaving,
  }
}
