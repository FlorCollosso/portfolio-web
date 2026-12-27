import { useEffect, useRef } from 'react'
import { chooseConsent, closeConsent, useConsent, type ConsentChoice } from '../../analytics/consent'
import { useI18n } from '../../i18n/useI18n'
import { buttonBase } from '../ui/ButtonLink'

const CHOICES = [
  ['denied', 'consent.reject'],
  ['granted', 'consent.accept'],
] as const satisfies readonly (readonly [ConsentChoice, string])[]

// Aviso de medición: aparece hasta que la persona elige y se puede reabrir desde el pie de página.
// Aceptar y rechazar pesan lo mismo, y no bloquea el resto del sitio.
export function ConsentBanner() {
  const { t } = useI18n()
  const { choice, reopened } = useConsent()
  const ref = useRef<HTMLElement>(null)

  // Al reabrirlo, el foco va al aviso; al cerrarlo, vuelve al botón que lo abrió
  useEffect(() => {
    if (!reopened) return
    const opener = document.activeElement
    ref.current?.focus()
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [reopened])

  if (choice && !reopened) return null

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby="consent-title"
      onKeyDown={(e) => e.key === 'Escape' && closeConsent()}
      className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 rounded-2xl border border-line bg-card p-5 text-ink shadow-[0_2rem_4rem_-2rem_rgb(20_20_20/0.45)] outline-none sm:right-auto sm:left-6 sm:w-96"
    >
      <h2 id="consent-title" className="font-serif text-lg">
        {t('consent.title')}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted text-pretty">{t('consent.text')}</p>
      {choice && <p className="mt-2 text-sm text-ink">{t(choice === 'granted' ? 'consent.nowGranted' : 'consent.nowDenied')}</p>}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {CHOICES.map(([value, label]) => (
          <button key={value} type="button" onClick={() => chooseConsent(value)} className={`${buttonBase} border border-ink/20 bg-card hover:border-ink`}>
            {t(label)}
          </button>
        ))}
      </div>
    </section>
  )
}
