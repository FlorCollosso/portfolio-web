import { forwardRef, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type RefObject } from 'react'
import { track } from '../../analytics/track'
import { box, catPlayZone, SCENE, yarnHome } from '../../data/scene'
import { YARN_BALL, YARN_THREAD } from './decor/decorParts'
import { useI18n } from '../../i18n/useI18n'

interface YarnProps {
  /** La escena, para pasar píxeles a unidades de la escena */
  sceneRef: RefObject<HTMLDivElement | null>
  reduced: boolean
  /** Avisa cuando la lana entra o sale de la zona del gato */
  onNear: (near: boolean) => void
  /** El gato le da un zarpazo */
  onBat: () => void
}

type Mode = 'rest' | 'drag' | 'fly' | 'return'

const S = yarnHome.size
// Cuánto hay que mover antes de que un toque pase a ser arrastre: el dedo tiembla más que el mouse
const DRAG_PX = { mouse: 5, touch: 10 }
// La bola del asset tiene centro (28.15, 27.78) y radio ~27: el viewBox la deja centrada (así gira sobre sí misma)
// y con un poco de margen, para que ocupe lo mismo que la anterior
const YARN_VIEWBOX = '-3 -3.37 62.3 62.3'
// Adonde llega la lana cuando se la "lanza" al gato con un toque o con el teclado
const TOSS = { dx: catPlayZone.x - 82 - yarnHome.x, dy: 300 - yarnHome.y }

const isNear = (dx: number, dy: number) =>
  Math.hypot(yarnHome.x + dx + S / 2 - catPlayZone.x, yarnHome.y + dy + S / 2 - catPlayZone.y) < catPlayZone.radius

// Bolita de lana: se puede agarrar y llevar hasta el gato para que juegue.
export const Yarn = forwardRef<HTMLButtonElement, YarnProps>(function Yarn({ sceneRef, reduced, onNear, onBat }, ref) {
  const { t } = useI18n()
  const [pos, setPos] = useState({ dx: 0, dy: 0, rot: 0 })
  const [mode, setMode] = useState<Mode>('rest')
  const drag = useRef<{ id: number; sx: number; sy: number; dx: number; dy: number; rot: number; scale: number; moved: boolean } | null>(null)
  const near = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const setNear = (value: boolean) => {
    if (near.current === value) return
    near.current = value
    onNear(value)
  }

  // Vuelve rodando a su lugar en la repisa
  const goHome = (rot: number) => {
    setMode('return')
    setPos({ dx: 0, dy: 0, rot: rot - 360 })
    later(() => {
      setMode('rest')
      setPos({ dx: 0, dy: 0, rot: 0 })
    }, 950)
  }

  // Cerca del gato: zarpazo, la lana salta un poquito y después vuelve a la repisa
  const play = (dx: number, dy: number, rot: number) => {
    setNear(true)
    later(onBat, reduced ? 0 : 260)
    later(() => {
      setMode('fly')
      setPos({ dx: dx - 26, dy: dy - 34, rot: rot - 140 })
    }, reduced ? 0 : 380)
    later(() => {
      setNear(false)
      goHome(rot - 140)
    }, reduced ? 200 : 900)
  }

  const toss = () => {
    if (mode !== 'rest') return
    track('library_interaction', { library_object: 'yarn' })
    setMode('fly')
    setPos({ dx: TOSS.dx, dy: TOSS.dy, rot: 300 })
    later(() => play(TOSS.dx, TOSS.dy, 300), reduced ? 0 : 650)
  }

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (mode !== 'rest' || !sceneRef.current || (e.pointerType === 'mouse' && e.button !== 0)) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // sin captura igual funciona mientras el puntero siga sobre la lana
    }
    drag.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      dx: pos.dx,
      dy: pos.dy,
      rot: pos.rot,
      scale: sceneRef.current.getBoundingClientRect().width / SCENE.width,
      moved: false,
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const mx = e.clientX - d.sx
    const my = e.clientY - d.sy
    if (!d.moved && Math.hypot(mx, my) < (e.pointerType === 'mouse' ? DRAG_PX.mouse : DRAG_PX.touch)) return
    if (!d.moved) {
      d.moved = true
      setMode('drag')
    }
    // Se mantiene dentro de la escena
    const dx = Math.max(-yarnHome.x, Math.min(SCENE.width - S - yarnHome.x, d.dx + mx / d.scale))
    const dy = Math.max(-yarnHome.y, Math.min(SCENE.height - S - yarnHome.y, d.dy + my / d.scale))
    // Rueda según cuánto se mueve en horizontal
    const rot = d.rot + ((dx - d.dx) / (S / 2)) * (180 / Math.PI)
    setPos({ dx, dy, rot })
    setNear(isNear(dx, dy))
  }

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved) return toss()
    track('library_interaction', { library_object: 'yarn' })
    if (isNear(pos.dx, pos.dy)) play(pos.dx, pos.dy, pos.rot)
    else {
      setNear(false)
      goHome(pos.rot)
    }
  }

  const onPointerCancel = () => {
    if (!drag.current) return
    drag.current = null
    setNear(false)
    goHome(pos.rot)
  }

  // Solo el teclado llega por click (los toques ya se resuelven en pointerup)
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) toss()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape' && drag.current) onPointerCancel()
  }

  const transition = {
    rest: 'none',
    drag: 'none',
    fly: 'transform 0.6s cubic-bezier(0.3, 0.7, 0.4, 1)',
    return: 'transform 0.9s var(--ease-swing)',
  }[mode]

  return (
    <button
      ref={ref}
      type="button"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onLostPointerCapture={onPointerCancel}
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-label={t('scene.yarn')}
      data-object="yarn"
      style={{
        ...box(yarnHome.x, yarnHome.y, S, S),
        transform: `translate(${(pos.dx / S) * 100}%, ${(pos.dy / S) * 100}%)`,
        transition,
      }}
      className={`group/yarn absolute pointer-events-auto touch-none select-none [animation:scene-in_0.9s_var(--ease-soft)_0.75s_backwards] before:absolute before:-inset-[45%] before:content-[''] ${
        mode === 'drag' ? 'z-40 cursor-grabbing' : mode === 'rest' ? 'z-10 cursor-grab' : 'z-40'
      }`}
    >
      <span
        className={`scene-piece relative block h-full w-full transition-transform duration-500 ease-[var(--ease-swing)] ${mode === 'drag' ? 'scale-[1.12] drop-shadow-[0_0.8cqw_0.8cqw_rgb(0_0_0/0.3)]' : 'group-hover/yarn:-translate-y-[10%]'}`}
      >
        {/* Hilo suelto (pieza original de la bolita, solo cuando descansa): va con la bola, así al pasar el mouse se levanta todo junto */}
        <svg
          aria-hidden="true"
          viewBox={YARN_VIEWBOX}
          className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-opacity duration-300 dark:brightness-[0.88] ${mode === 'rest' ? 'opacity-100' : 'opacity-0'}`}
        >
          {YARN_THREAD}
        </svg>
        {/* La bola gira sobre su centro mientras rueda */}
        <svg
          aria-hidden="true"
          viewBox={YARN_VIEWBOX}
          className="h-full w-full overflow-visible dark:brightness-[0.88]"
          style={{ transform: `rotate(${pos.rot}deg)`, transition }}
        >
          {YARN_BALL}
        </svg>
      </span>
    </button>
  )
})
