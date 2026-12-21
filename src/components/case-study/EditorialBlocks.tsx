import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { FiChevronLeft, FiChevronRight, FiGrid, FiMaximize2 } from 'react-icons/fi'
import { useI18n } from '../../i18n/useI18n'
import { Handnote } from '../ui/Handnote'
import { Reveal } from '../ui/Reveal'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { blockTitle, eyebrow, type Of } from './CaseBlocks'
import { useLightbox, visibleMedia, type MediaMap, type ResolvedMedia } from './mediaResolver'

// Bloques propios del diseño editorial: la revista hojeable y la retícula del documento.

const TURN_MS = 900

function Heading({ label, title, text }: { label: Of<'magazine'>['label']; title: Of<'magazine'>['title']; text: Of<'magazine'>['text'] }) {
  const { lang } = useI18n()
  return (
    <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className={`${eyebrow} text-teal-deep`}>{label[lang]}</p>
        <h3 className={blockTitle}>{title[lang]}</h3>
      </div>
      <p className="text-muted text-pretty lg:col-span-6 lg:col-start-7 lg:self-end">{text[lang]}</p>
    </Reveal>
  )
}

/** Una página impresa: papel con una sombra suave hacia el lomo */
function Page({ page, side }: { page?: ResolvedMedia; side: 'left' | 'right' }) {
  if (!page) return null
  return (
    <span className="absolute inset-0 block overflow-hidden bg-white">
      <ResponsiveImage image={{ base: page.base, alt: '' }} sizes="(min-width: 1024px) 34rem, 50vw" className="h-full w-full object-cover" />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            side === 'left'
              ? 'linear-gradient(to left, rgb(0 0 0 / 0.22), rgb(0 0 0 / 0.06) 4%, transparent 12%)'
              : 'linear-gradient(to right, rgb(0 0 0 / 0.2), rgb(0 0 0 / 0.05) 4%, transparent 12%)',
        }}
      />
    </span>
  )
}

type Turn = { dir: 1 | -1; from: number; run: boolean }

// Revista hojeable hecha a mano: la hoja derecha gira sobre el lomo en 3D y la doble página siguiente aparece debajo.
// Tapa y contratapa se muestran solas y centradas, como una revista cerrada.
export function Magazine({ block, media }: { block: Of<'magazine'>; media: MediaMap }) {
  const { t, lang } = useI18n()
  const openLightbox = useLightbox()
  const pages = visibleMedia(block.pages, media).filter((p) => p.available)
  const last = Math.ceil(pages.length / 2)
  const [spread, setSpread] = useState(0)
  const [turn, setTurn] = useState<Turn | null>(null)
  const reduced = useRef(false)
  const startX = useRef<number | null>(null)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  // Si la transición no llega a terminar (pestaña oculta, por ejemplo), la vuelta se cierra igual
  const running = turn?.run ?? false
  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => finish(), TURN_MS + 150)
    return () => window.clearTimeout(id)
  }, [running])

  if (pages.length < 2) return null

  const left = (s: number) => (s === 0 ? undefined : pages[2 * s - 1])
  const right = (s: number) => (s === last ? undefined : pages[2 * s])
  const offset = (s: number) => (s === 0 ? '-25%' : s === last ? '25%' : '0%')

  const go = (dir: 1 | -1) => {
    if (turn) return
    const to = spread + dir
    if (to < 0 || to > last) return
    if (reduced.current) return setSpread(to)
    setTurn({ dir, from: spread, run: false })
    requestAnimationFrame(() => requestAnimationFrame(() => setTurn({ dir, from: spread, run: true })))
  }

  function finish() {
    setTurn((current) => {
      if (current) setSpread(current.from + current.dir)
      return null
    })
  }

  const jump = (s: number) => {
    if (!turn) setSpread(s)
  }

  // Qué se ve quieto y qué gira, según el sentido de la vuelta
  const s = spread
  let staticLeft = left(s)
  let staticRight = right(s)
  let leaf: { front?: ResolvedMedia; back?: ResolvedMedia; angle: number } | null = null
  let target = s
  if (turn) {
    const f = turn.from
    if (turn.dir === 1) {
      staticLeft = left(f)
      staticRight = right(f + 1)
      leaf = { front: right(f), back: left(f + 1), angle: turn.run ? -180 : 0 }
      target = turn.run ? f + 1 : f
    } else {
      staticLeft = left(f - 1)
      staticRight = right(f)
      leaf = { front: right(f - 1), back: left(f), angle: turn.run ? 0 : -180 }
      target = turn.run ? f - 1 : f
    }
  }

  const labelOf = (n: number) => {
    if (n === 0) return lang === 'en' ? 'Cover' : 'Tapa'
    if (n === last) return lang === 'en' ? 'Back cover' : 'Contratapa'
    return `${2 * n}–${2 * n + 1}`
  }
  const current = labelOf(s)
  const visible = [left(s), right(s)].filter(Boolean) as ResolvedMedia[]

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }
  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }

  const transition = `transform ${TURN_MS}ms cubic-bezier(0.45, 0.05, 0.25, 1)`
  const navButton =
    'grid size-11 place-items-center rounded-full border border-ink/20 bg-card transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-35'

  return (
    <div className="space-y-10">
      <Heading label={block.label} title={block.title} text={block.text} />

      <Reveal delay={100}>
        <div className="rounded-[0.5rem] bg-wall px-4 pt-10 pb-6 sm:px-10 sm:pt-14 lg:px-16">
          {/* Escenario: la revista se centra según esté cerrada o abierta */}
          <div
            role="group"
            aria-roledescription={lang === 'en' ? 'magazine' : 'revista'}
            aria-label={block.title[lang]}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="mx-auto max-w-[46rem] touch-pan-y rounded-sm outline-offset-8 select-none"
          >
            <div className="relative aspect-[3496/2480] [perspective:2600px]">
              <div
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={{ transform: `translateX(${offset(target)})`, transition: reduced.current ? undefined : transition }}
              >
                {/* Sombra sobre la mesa */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-[3%] rounded-[50%] bg-ink/25 blur-2xl transition-[left,right] duration-700"
                  style={{ left: staticLeft || leaf ? '4%' : '54%', right: staticRight || leaf ? '4%' : '54%', top: '92%', height: '8%' }}
                />
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={!staticLeft || !!turn}
                  aria-label={t('case.prev')}
                  className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize shadow-[0_1rem_2rem_-1rem_rgb(0_0_0/0.45)] disabled:cursor-default disabled:shadow-none"
                  style={{ visibility: staticLeft ? 'visible' : 'hidden' }}
                >
                  <Page page={staticLeft} side="left" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={!staticRight || !!turn}
                  aria-label={t('case.next')}
                  className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize shadow-[0_1rem_2rem_-1rem_rgb(0_0_0/0.45)] disabled:cursor-default disabled:shadow-none"
                  style={{ visibility: staticRight ? 'visible' : 'hidden' }}
                >
                  <Page page={staticRight} side="right" />
                </button>

                {/* La hoja que gira sobre el lomo */}
                {leaf && (
                  <span
                    aria-hidden="true"
                    onTransitionEnd={(e) => e.propertyName === 'transform' && e.target === e.currentTarget && finish()}
                    className="absolute inset-y-0 right-0 w-1/2 origin-left [transform-style:preserve-3d]"
                    style={{ transform: `rotateY(${leaf.angle}deg)`, transition } as CSSProperties}
                  >
                    <span className="absolute inset-0 [backface-visibility:hidden]">
                      <Page page={leaf.front} side="right" />
                    </span>
                    <span className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <Page page={leaf.back} side="left" />
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Controles: anterior, número de página, siguiente y ampliar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} disabled={s === 0 || !!turn} aria-label={t('case.prev')} className={navButton}>
                <FiChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <p aria-live="polite" className="min-w-28 text-center font-serif text-lg italic tabular-nums">
                <span className="sr-only">{lang === 'en' ? 'Showing: ' : 'Mostrando: '}</span>
                {s === 0 || s === last ? current : `${lang === 'en' ? 'Pages' : 'Páginas'} ${current}`}
              </p>
              <button type="button" onClick={() => go(1)} disabled={s === last || !!turn} aria-label={t('case.next')} className={navButton}>
                <FiChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => openLightbox(pages, Math.max(0, pages.indexOf(visible[0])))}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium transition-colors hover:border-rose hover:text-rose-deep"
            >
              <FiMaximize2 aria-hidden="true" className="size-4" />
              {lang === 'en' ? 'Read up close' : 'Leer de cerca'}
            </button>
          </div>

          {/* Índice de dobles páginas para saltar directo */}
          <ol className="mt-5 flex flex-wrap gap-x-1 gap-y-1 border-t border-line pt-4 text-sm" aria-label={lang === 'en' ? 'Spreads' : 'Dobles páginas'}>
            {Array.from({ length: last + 1 }, (_, n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => jump(n)}
                  aria-current={n === s ? 'page' : undefined}
                  className={`min-h-9 rounded-full px-3 tabular-nums transition-colors ${n === s ? 'bg-rose text-[var(--color-on-accent,white)]' : 'text-muted hover:text-ink'}`}
                >
                  {labelOf(n)}
                </button>
              </li>
            ))}
          </ol>
        </div>
        {block.note && (
          <Handnote className="mt-4" tilt={-2}>
            {block.note[lang]}
          </Handnote>
        )}
      </Reveal>
    </div>
  )
}

// La retícula del documento de InDesign, dibujada con sus medidas reales sobre una doble página.
// Colores de guía como en InDesign: márgenes magenta, columnas violeta y línea base celeste.
export function GridOverlay({ block, media }: { block: Of<'grid'>; media: MediaMap }) {
  const { lang } = useI18n()
  const openLightbox = useLightbox()
  const [shown, setShown] = useState(true)
  const [item] = visibleMedia([block.media], media)
  if (!item?.available) return null
  const { width: W, height: H, margin: M, columns, baseline, baselineStart } = block.page
  const lines: number[] = []
  for (let y = baselineStart; y <= H - M + 0.1; y += baseline) lines.push(y)

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-4">
        <p className={`${eyebrow} text-teal-deep`}>{block.label[lang]}</p>
        <h3 className={blockTitle}>{block.title[lang]}</h3>
        <p className="mt-4 text-muted text-pretty">{block.text[lang]}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
          {block.specs.map((spec) => (
            <div key={spec.label.es} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="font-serif text-teal-deep italic">{spec.label[lang]}</dt>
              <dd className="text-right">{spec.value[lang]}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => setShown((v) => !v)}
          aria-pressed={shown}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium transition-colors hover:border-rose hover:text-rose-deep"
        >
          <FiGrid aria-hidden="true" className="size-4" />
          {shown ? (lang === 'en' ? 'Hide grid' : 'Ocultar retícula') : lang === 'en' ? 'Show grid' : 'Mostrar retícula'}
        </button>
      </Reveal>

      <Reveal delay={100} className="lg:col-span-8">
        <button
          type="button"
          onClick={() => openLightbox([item], 0)}
          className="group relative block w-full cursor-zoom-in shadow-[0_1.5rem_3rem_-2rem_rgb(20_20_20/0.6)]"
          style={{ aspectRatio: item.ratio }}
          aria-label={item.title}
        >
          <ResponsiveImage image={{ base: item.base, alt: item.alt }} sizes="(min-width: 1024px) 52rem, 100vw" className="h-full w-full object-cover" />
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${W * 2} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full transition-opacity duration-500"
            style={{ opacity: shown ? 1 : 0 }}
          >
            {[0, W].map((x0) => (
              <g key={x0}>
                {lines.map((y) => (
                  <line key={y} x1={x0 + M} x2={x0 + W - M} y1={y} y2={y} stroke="#29a9e0" strokeOpacity="0.55" strokeWidth="0.4" />
                ))}
                {columns.map((c, i) =>
                  i % 2 === 0 ? (
                    <rect key={i} x={x0 + M + c} y={M} width={columns[i + 1] - c} height={H - 2 * M} fill="#7a4fd6" fillOpacity="0.09" stroke="#7a4fd6" strokeOpacity="0.8" strokeWidth="0.6" />
                  ) : null,
                )}
                <rect x={x0 + M} y={M} width={W - 2 * M} height={H - 2 * M} fill="none" stroke="#e5008a" strokeWidth="0.8" />
              </g>
            ))}
            <line x1={W} x2={W} y1={0} y2={H} stroke="#000" strokeOpacity="0.25" strokeWidth="0.6" />
          </svg>
        </button>
      </Reveal>
    </div>
  )
}
