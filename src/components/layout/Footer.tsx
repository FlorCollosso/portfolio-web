import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { openConsent } from '../../analytics/consent'
import { track } from '../../analytics/track'
import { useI18n } from '../../i18n/useI18n'
import type { Profile } from '../../types/portfolio'
import { CatFace } from '../scene/CatFace'
import { SocialIcon } from '../ui/SocialIcon'

const year = new Date().getFullYear()

const PEEK_MS = 4000
// Lo que tarda en subir o bajar: los toques que llegan mientras se mueve no cuentan
const PEEK_MOVE_MS = 500

// El gato se asoma por el borde del footer. Con mouse sube al pasar por encima; con el dedo (o el teclado),
// un toque lo hace asomarse hasta la misma altura y otro lo esconde. Si no, se esconde solo.
function FooterCat() {
  const { t } = useI18n()
  const [out, setOut] = useState(false)
  const pointer = useRef('')
  const movedAt = useRef(-PEEK_MOVE_MS)

  useEffect(() => {
    if (!out) return
    const timer = window.setTimeout(() => {
      movedAt.current = performance.now()
      setOut(false)
    }, PEEK_MS)
    return () => window.clearTimeout(timer)
  }, [out])

  const toggle = (e: MouseEvent) => {
    // Con mouse alcanza el hover, como siempre (detail 0 = teclado)
    if (e.detail !== 0 && pointer.current === 'mouse' && window.matchMedia('(hover: hover)').matches) return
    const now = performance.now()
    if (now - movedAt.current < PEEK_MOVE_MS) return
    movedAt.current = now
    setOut((v) => !v)
  }

  return (
    <button
      type="button"
      onPointerDown={(e: PointerEvent) => (pointer.current = e.pointerType)}
      onClick={toggle}
      aria-pressed={out}
      aria-label={t('footer.cat')}
      className="touch-area group absolute -top-[2.6rem] right-[12%] h-[2.6rem] w-20 touch-manipulation [--hidden:38%] [--peek:4%] [--touch-area:-0.75rem_-0.75rem_0] [-webkit-tap-highlight-color:transparent]"
    >
      {/* --peek es la única altura a la que se asoma: la comparten hover, toque y teclado. Es un porcentaje
          del propio gato, y la ventana recorta el resto justo sobre la línea del footer */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 block overflow-hidden">
        <CatFace
          follow
          className={`w-20 transition-transform duration-500 ease-[var(--ease-swing)] ${
            out ? 'translate-y-(--peek)' : 'translate-y-(--hidden) group-hover:translate-y-(--peek)'
          }`}
        />
      </span>
    </button>
  )
}

export function Footer({ profile }: { profile: Profile }) {
  const { t } = useI18n()
  return (
    <footer className="relative mt-10 border-t border-line px-4 pt-14 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1.5rem))] sm:px-6">
      <FooterCat />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-serif text-lg text-ink">
            {profile.name}
            <span className="text-rose">.</span>
          </p>
          <p className="mt-2 max-w-xl leading-relaxed text-pretty">
            © {year} · {t('footer.credit', { city: profile.location.split(',')[0] })}
          </p>
          <button type="button" onClick={openConsent} className="mt-2 min-h-6 cursor-pointer underline decoration-line underline-offset-4 transition-colors hover:text-ink">
            {t('consent.manage')}
          </button>
        </div>
        <ul className="flex gap-1">
          {profile.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.url}
                onClick={() => track('contact_click', { contact_method: social.id, contact_action: 'open', click_location: 'footer' })}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-rose-soft hover:text-rose-deep"
              >
                <SocialIcon id={social.id} />
                <span className="sr-only">{social.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
