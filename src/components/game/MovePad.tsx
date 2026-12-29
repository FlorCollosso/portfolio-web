import { useImperativeHandle, useRef, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type Ref } from 'react'
import { useI18n } from '../../i18n/useI18n'

export type Direction = 'up' | 'down' | 'left' | 'right'
export interface MovePadHandle {
  /** Suelta el control: corta el gesto en curso, frena a Nami y vuelve la palanca al centro */
  release: () => void
}

interface MovePadProps {
  ref?: Ref<MovePadHandle>
  /** Las direcciones que pide el pulgar, cada vez que cambian */
  onMove: (dirs: Record<Direction, boolean>) => void
  /** Si es false (menús, pausa), el gesto no arranca */
  canMove: () => boolean
  /** Un toque sin puntero (Enter o lector de pantalla sobre una flecha) */
  onTap: (dir: Direction) => void
}

const DIRECTIONS: Direction[] = ['up', 'left', 'right', 'down']
const GLYPH: Record<Direction, string> = { up: '▲', down: '▼', left: '◀', right: '▶' }
const LABEL = { up: 'game.padUp', down: 'game.padDown', left: 'game.padLeft', right: 'game.padRight' } as const
const NONE: Record<Direction, boolean> = { up: false, down: false, left: false, right: false }

/** Zona muerta: menos que esto no mueve a Nami (px) */
const DEAD = 9
/** Hasta dónde se aleja el pulgar de su centro. Si sigue de largo, el centro lo acompaña: así, para dar la vuelta alcanza un gesto corto */
const REACH = 26
/** Cuánto de ese recorrido hace la palanca dibujada */
const KNOB = 0.42
/** Un eje se suma al otro (diagonal, como con dos teclas) si llega a esta parte de su largo */
const DIAGONAL = 0.5

// Control de movimiento: una sola pieza que es cruceta y joystick a la vez.
// Apoyar el dedo en una flecha mueve hacia ahí; arrastrarlo cambia la dirección sin levantarlo.
// Escribe directo en el DOM (atributos y transform), sin volver a renderizar la consola en cada movimiento.
export function MovePad({ ref, onMove, canMove, onTap }: MovePadProps) {
  const { t } = useI18n()
  const zone = useRef<HTMLDivElement>(null)
  const knob = useRef<HTMLSpanElement>(null)
  const drag = useRef<{ id: number; ox: number; oy: number } | null>(null)
  const current = useRef(NONE)

  const apply = (dirs: Record<Direction, boolean>, x: number, y: number) => {
    if (knob.current) knob.current.style.transform = x || y ? `translate(${(x * KNOB).toFixed(1)}px, ${(y * KNOB).toFixed(1)}px)` : ''
    if (DIRECTIONS.every((d) => dirs[d] === current.current[d])) return
    current.current = dirs
    for (const d of DIRECTIONS) zone.current?.toggleAttribute(`data-${d}`, dirs[d])
    onMove(dirs)
  }

  const release = () => {
    const d = drag.current
    if (!d) return
    drag.current = null
    zone.current?.removeAttribute('data-held')
    if (zone.current?.hasPointerCapture(d.id)) zone.current.releasePointerCapture(d.id)
    apply(NONE, 0, 0)
  }
  useImperativeHandle(ref, () => ({ release }))

  const follow = (clientX: number, clientY: number) => {
    const d = drag.current
    if (!d) return
    let x = clientX - d.ox
    let y = clientY - d.oy
    const dist = Math.hypot(x, y)
    if (dist > REACH) {
      x *= REACH / dist
      y *= REACH / dist
      d.ox = clientX - x
      d.oy = clientY - y
    }
    if (dist < DEAD) return apply(NONE, x, y)
    const ax = Math.abs(x)
    const ay = Math.abs(y)
    const horizontal = ax > ay * DIAGONAL
    const vertical = ay > ax * DIAGONAL
    apply({ up: vertical && y < 0, down: vertical && y > 0, left: horizontal && x < 0, right: horizontal && x > 0 }, x, y)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current || (e.pointerType === 'mouse' && e.button !== 0) || !canMove()) return
    e.preventDefault()
    try {
      // El gesto sigue aunque el pulgar se salga de la zona
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // sin captura: igual funciona mientras el dedo siga encima
    }
    const r = e.currentTarget.getBoundingClientRect()
    drag.current = { id: e.pointerId, ox: r.left + r.width / 2, oy: r.top + r.height / 2 }
    e.currentTarget.setAttribute('data-held', '')
    follow(e.clientX, e.clientY)
  }
  const onPointerMove = (e: ReactPointerEvent) => {
    if (drag.current?.id === e.pointerId) follow(e.clientX, e.clientY)
  }
  const onPointerEnd = (e: ReactPointerEvent) => {
    if (drag.current?.id === e.pointerId) release()
  }

  return (
    <div
      ref={zone}
      className="mq-dpad"
      role="group"
      aria-label={t('game.padMove')}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      onContextMenu={(e: ReactMouseEvent) => e.preventDefault()}
    >
      {DIRECTIONS.map((dir) => (
        <button key={dir} type="button" className={`mq-dpad-btn mq-dpad-${dir}`} aria-label={t(LABEL[dir])} onClick={(e) => e.detail === 0 && onTap(dir)}>
          <span aria-hidden="true">{GLYPH[dir]}</span>
        </button>
      ))}
      <span aria-hidden="true" className="mq-dpad-mid" />
      <span ref={knob} aria-hidden="true" className="mq-knob" />
    </div>
  )
}
