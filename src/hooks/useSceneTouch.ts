import { useEffect, type RefObject } from 'react'

// Señales de "esto se puede tocar", en orden de importancia. Los ids son los data-object de la escena
// y el tipo elige la animación (ver "Biblioteca en pantallas táctiles" en index.css).
const INTRO: [string, string][] = [
  ['mr-obras', 'lift'],
  ['magic-bloom', 'shine'],
  ['console', 'screen'],
]
const LATER: [string, string][] = [
  ['spark', 'lift'],
  ['los-andes', 'shine'],
  ['micha', 'lift'],
  ['rodanteros', 'lift'],
  ['console', 'screen'],
]
const FIRST_MS = 1600
const INTRO_GAP_MS = 1300
const LATER_GAP_MS = 8000
const CUE_MS = 1400
const PRESS_MS = 160

/**
 * Sin mouse no hay hover que delate qué es interactivo. Mientras la escena está a la vista, sus objetos hacen
 * un gesto corto, de a uno. Es una lista finita y se corta apenas la persona toca algo.
 * Trabaja con atributos en el DOM para no volver a renderizar la escena en cada señal.
 */
export function useSceneCues(sceneRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || !enabled) return
    const queue = [...INTRO, ...LATER]
    let step = 0
    let timer = 0
    let clear = 0
    let current: Element | null = null

    const rest = () => {
      window.clearTimeout(clear)
      current?.removeAttribute('data-cue')
      current = null
    }
    const next = () => {
      const cue = queue[step]
      if (!cue) return
      if (!document.hidden) {
        step += 1
        rest()
        current = scene.querySelector(`[data-object="${cue[0]}"]`)
        current?.setAttribute('data-cue', cue[1])
        clear = window.setTimeout(rest, CUE_MS)
      }
      timer = window.setTimeout(next, step < INTRO.length ? INTRO_GAP_MS : LATER_GAP_MS)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer)
        if (entry.isIntersecting) timer = window.setTimeout(next, FIRST_MS)
      },
      { threshold: 0.5 },
    )
    observer.observe(scene)

    const stop = () => {
      observer.disconnect()
      window.clearTimeout(timer)
      rest()
      scene.removeEventListener('click', stop)
    }
    scene.addEventListener('click', stop)
    return stop
  }, [sceneRef, enabled])
}

/**
 * Respuesta inmediata al dedo: el objeto se hunde apenas mientras se lo toca. La acción sigue en el click,
 * que el navegador no dispara si el dedo termina desplazando la página.
 */
export function useSceneTouchPress(sceneRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    let pressed: Element | null = null
    let since = 0
    let timer = 0

    const clear = () => {
      window.clearTimeout(timer)
      pressed?.removeAttribute('data-pressed')
      pressed = null
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !e.isPrimary) return
      clear()
      pressed = (e.target as Element).closest('[data-object]')
      pressed?.setAttribute('data-pressed', '')
      since = performance.now()
    }
    // En un toque muy corto, se sostiene un instante para que llegue a verse
    const onUp = () => {
      if (pressed) timer = window.setTimeout(clear, Math.max(0, PRESS_MS - (performance.now() - since)))
    }

    scene.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', clear)
    return () => {
      clear()
      scene.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', clear)
    }
  }, [sceneRef])
}
