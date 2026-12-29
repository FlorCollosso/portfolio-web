import { useRef } from 'react'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiLayers } from 'react-icons/fi'
import { useI18n } from '../../i18n/useI18n'
import type { CaseBlock as CaseBlockData, GallerySpan, Localized } from '../../types/caseStudy'
import type { Project } from '../../types/portfolio'
import { Handnote } from '../ui/Handnote'
import { Reveal } from '../ui/Reveal'
import { CaseMedia } from './CaseMedia'
import { TypeSpecimen } from './TypeSpecimen'
import { GridOverlay, Magazine } from './EditorialBlocks'
import { Comparison, Evolution, Flow, Insights, Methods, Naming, Personas, Priorities, TaskFlow, Testing, Tree, Userflow } from './UxBlocks'
import { visibleMedia, type MediaMap } from './mediaResolver'

interface BlockProps {
  block: CaseBlockData
  media: MediaMap
  project: Project
}

export function CaseBlock({ block, media, project }: BlockProps) {
  switch (block.type) {
    case 'needs':
      return <Needs block={block} />
    case 'process':
      return <Process steps={project.process} />
    case 'gallery':
      return <Gallery block={block} media={media} />
    case 'story':
      return <Story block={block} media={media} />
    case 'phones':
      return <Phones block={block} media={media} />
    case 'principle':
      return <Principle block={block} />
    case 'carousel':
      return <Carousel block={block} media={media} />
    case 'stack':
      return <Stack block={block} />
    case 'highlights':
      return <Highlights items={project.highlights} />
    case 'facts':
      return <Facts block={block} />
    case 'spotlight':
      return <Spotlight block={block} media={media} />
    case 'palette':
      return <Palette block={block} />
    case 'typeface':
      return <TypeSpecimen block={block} />
    case 'sequence':
      return <Sequence block={block} media={media} />
    case 'outcome':
      return <Outcome block={block} />
    case 'methods':
      return <Methods block={block} />
    case 'insights':
      return <Insights block={block} />
    case 'personas':
      return <Personas block={block} media={media} />
    case 'priorities':
      return <Priorities block={block} />
    case 'tree':
      return <Tree block={block} media={media} />
    case 'userflow':
      return <Userflow block={block} media={media} />
    case 'evolution':
      return <Evolution block={block} media={media} />
    case 'comparison':
      return <Comparison block={block} media={media} />
    case 'flow':
      return <Flow block={block} media={media} />
    case 'testing':
      return <Testing block={block} />
    case 'taskflow':
      return <TaskFlow block={block} media={media} />
    case 'naming':
      return <Naming block={block} media={media} />
    case 'magazine':
      return <Magazine block={block} media={media} />
    case 'grid':
      return <GridOverlay block={block} media={media} />
  }
}

export const eyebrow = 'text-xs font-semibold tracking-[0.16em] uppercase'
export const blockTitle = 'mt-3 font-serif text-3xl leading-[1.05] font-normal tracking-[-0.015em] text-balance sm:text-4xl'

export function BlockText({ label, title, text, dark = false }: { label: Localized; title: Localized; text: Localized; dark?: boolean }) {
  const { lang } = useI18n()
  return (
    <>
      <p className={`${eyebrow} ${dark ? 'text-[#93d3d0]' : 'text-teal-deep'}`}>{label[lang]}</p>
      <h3 className={blockTitle}>{title[lang]}</h3>
      <p className={`mt-4 text-pretty ${dark ? 'text-[#d7e4e2]' : 'text-muted'}`}>{text[lang]}</p>
    </>
  )
}

// Ficha del proyecto: una línea fina de datos, sin tarjetas.
function Facts({ block }: { block: Of<'facts'> }) {
  const { lang } = useI18n()
  return (
    <Reveal className="relative">
      <dl className={`grid gap-6 border-t border-ink pt-6 sm:grid-cols-2 lg:gap-10 ${block.items.length === 4 ? 'lg:grid-cols-[0.8fr_0.8fr_1.5fr_1.1fr]' : 'lg:grid-cols-[0.6fr_0.9fr_1.2fr_1fr_1.3fr]'}`}>
        {block.items.map((item) => (
          <div key={item.label.es}>
            <dt className="font-serif text-sm text-teal-deep italic">{item.label[lang]}</dt>
            <dd className="mt-1 text-pretty">{item.value[lang]}</dd>
          </div>
        ))}
      </dl>
      {block.note && (
        <Handnote className="case-facts-note mt-6 lg:absolute lg:-top-10 lg:right-0 lg:mt-0" tilt={-3}>
          {block.note[lang]}
        </Handnote>
      )}
    </Reveal>
  )
}

// Una pieza protagonista. En "split" comparte fila con el texto; en "wide" ocupa todo el ancho y el texto va debajo.
function Spotlight({ block, media }: { block: Of<'spotlight'>; media: MediaMap }) {
  const { lang } = useI18n()
  const [item] = visibleMedia([block.media], media)
  if (!item) return null
  const wide = block.layout === 'wide'
  const panel = block.panel ? 'rounded-[0.5rem] bg-[#0a2538] px-8 py-14 sm:px-14 sm:py-20' : ''

  const note = block.note && (
    <Handnote className="mt-4" tilt={-3}>
      {block.note[lang]}
    </Handnote>
  )

  if (wide) {
    return (
      <div>
        <Reveal className={panel}>
          <CaseMedia item={item} sizes="(min-width: 1024px) 80rem, 100vw" bare={block.panel || block.bare} />
        </Reveal>
        <Reveal delay={100} className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className={`${eyebrow} text-teal-deep`}>{block.label[lang]}</p>
            <h3 className={blockTitle}>{block.title[lang]}</h3>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <p className="text-muted text-pretty">{block.text[lang]}</p>
            {note}
          </div>
        </Reveal>
      </div>
    )
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`lg:col-span-8 ${panel} ${block.reverse ? 'lg:order-2' : ''}`}>
        <CaseMedia item={item} sizes="(min-width: 1024px) 50vw, 100vw" bare={block.panel || block.bare} className={block.panel ? 'mx-auto max-w-xl' : block.bare ? 'mx-auto max-w-sm lg:max-w-md' : ''} />
      </Reveal>
      <Reveal delay={100} className={`lg:col-span-4 ${block.reverse ? 'lg:order-1' : ''}`}>
        <BlockText label={block.label} title={block.title} text={block.text} />
        {note}
      </Reveal>
    </div>
  )
}

// Paleta dibujada con sus valores reales: muestras amplias y abiertas, sin tabla ni caja alrededor.
function Palette({ block }: { block: Of<'palette'> }) {
  const { lang } = useI18n()

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-4">
        <BlockText label={block.label} title={block.title} text={block.text} />
        {block.note && (
          <Handnote className="mt-4" tilt={-2}>
            {block.note[lang]}
          </Handnote>
        )}
      </Reveal>
      <Reveal delay={100} className="lg:col-span-8">
        <ul className={`grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:gap-x-4 ${block.columns === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-5'}`}>
          {block.colors.map((color, i) => (
            <li key={color.hex} className={i === 0 ? 'col-span-2 sm:col-span-1' : ''}>
              <span
                aria-hidden="true"
                className={`block rounded-[0.35rem] shadow-[inset_0_0_0_1px_rgb(20_20_20/0.08)] sm:aspect-[3/4] ${i === 0 ? 'aspect-[8/3]' : 'aspect-[4/3]'}`}
                style={{ backgroundColor: color.hex }}
              />
              <p className="mt-3 font-serif text-lg leading-tight">{color.name[lang]}</p>
              <p className="mt-0.5 font-mono text-xs tracking-wide text-muted uppercase">{color.hex}</p>
              <p className="mt-2 border-t border-ink/10 pt-2 text-xs text-muted text-pretty">{color.role[lang]}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}

// Interacción destacada: una captura grande, tres decisiones y un enlace a la experiencia real en el sitio.
function Sequence({ block, media }: { block: Of<'sequence'>; media: MediaMap }) {
  const { lang, t } = useI18n()
  const [main] = visibleMedia([block.media], media)
  if (!main) return null

  return (
    <div className="-mx-5 bg-[#0a2538] px-5 py-12 text-[#f7f6f5] sm:-mx-8 sm:px-8 sm:py-16 lg:mx-0 lg:rounded-[0.5rem] lg:p-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <BlockText label={block.label} title={block.title} text={block.text} dark />
          {block.decisions && (
            <ul className="mt-7 space-y-4 border-t border-white/15 pt-6 text-sm">
              {block.decisions.map((d) => (
                <li key={d.title.es} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="text-[#f2abbc]">✦</span>
                  <p className="text-pretty text-[#d7e4e2]">
                    <span className="font-semibold text-[#f7f6f5]">{d.title[lang]}.</span> {d.text[lang]}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        <Reveal delay={100} className="lg:col-span-8">
          <CaseMedia item={main} sizes="(min-width: 1024px) 58vw, 100vw" />
          {block.links && block.links.length > 0 && (
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {block.links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f2abbc] ${
                    i === 0
                      ? 'bg-[#00c4be] text-[#0a2538] hover:bg-[#b1ece5]'
                      : 'border border-[#93d3d0]/50 text-[#d7e4e2] hover:border-[#00c4be] hover:bg-white/5 hover:text-[#f7f6f5]'
                  }`}
                >
                  {i === 0 && <FiLayers aria-hidden="true" className="size-4" />}
                  {link.label[lang]}
                  <FiArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">{t('case.newTab')}</span>
                </a>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </div>
  )
}

// Cierre: una idea en grande, el párrafo que la explica y la tecnología en una sola línea.
function Outcome({ block }: { block: Of<'outcome'> }) {
  const { lang } = useI18n()
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="font-serif text-2xl leading-[1.25] font-light text-balance sm:text-3xl lg:text-[2.1rem]">{block.lead[lang]}</p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="text-muted text-pretty">{block.text[lang]}</p>
        </Reveal>
      </div>
      {block.signoff && (
        <Reveal delay={200} className="mt-12 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6 lg:mt-14">
          <Handnote className="!text-3xl sm:!text-4xl" tilt={-3}>
            {block.signoff.note[lang]}
          </Handnote>
          <p className="max-w-[44ch] text-sm text-muted text-pretty">{block.signoff.text[lang]}</p>
        </Reveal>
      )}
    </div>
  )
}

export type Of<T extends CaseBlockData['type']> = Extract<CaseBlockData, { type: T }>

function Needs({ block }: { block: Of<'needs'> }) {
  const { lang } = useI18n()
  return (
    <Reveal>
      <ul className="grid border-y border-ink md:grid-cols-3">
        {block.items.map((item, i) => (
          <li key={item.title.es} className="border-line py-6 max-md:not-last:border-b md:px-7 md:py-8 md:not-last:border-r md:first:pl-0">
            <span className="font-serif text-sm text-rose-deep italic">0{i + 1}</span>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight">{item.title[lang]}</h3>
            <p className="mt-2 text-muted text-pretty">{item.text[lang]}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

function Process({ steps }: { steps?: string[] }) {
  const { t } = useI18n()
  if (!steps?.length) return null
  return (
    <Reveal>
      <h3 className="font-serif text-lg text-teal-deep italic">{t('modal.process')}</h3>
      <ol className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm text-muted">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-soft text-xs font-bold text-teal-deep">{i + 1}</span>
            <span className="text-pretty">{step}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

const spans: Record<GallerySpan, string> = {
  full: 'col-span-2 md:col-span-12',
  wide: 'col-span-2 md:col-span-8',
  side: 'col-span-2 md:col-span-4',
  half: 'col-span-2 md:col-span-6',
  third: 'col-span-1 md:col-span-4',
  small: 'col-span-1 md:col-span-2',
}

const spanSizes: Record<GallerySpan, string> = {
  full: '(min-width: 1024px) 80rem, 100vw',
  wide: '(min-width: 768px) 60vw, 100vw',
  side: '(min-width: 768px) 30vw, 100vw',
  half: '(min-width: 768px) 45vw, 100vw',
  third: '(min-width: 768px) 30vw, 50vw',
  small: '(min-width: 768px) 16vw, 50vw',
}

// Composición asimétrica: cada pieza define su ancho y, si quiere, baja un poco para romper la grilla.
function Gallery({ block, media }: { block: Of<'gallery'>; media: MediaMap }) {
  const items = visibleMedia(block.items.map((i) => i.id), media)
  if (!items.length) return null
  const layout = (id: string) => block.items.find((i) => i.id === id)!

  return (
    <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 md:grid-cols-12 lg:gap-8">
      {items.map((item) => {
        const { span, drop } = layout(item.id)
        const solo = items.length === 1
        return (
          <Reveal key={item.id} className={`${solo ? spans.full : spans[span]} ${drop && !solo ? 'md:mt-14' : ''}`}>
            <CaseMedia item={item} group={items} sizes={spanSizes[solo ? 'full' : span]} caption />
          </Reveal>
        )
      })}
    </div>
  )
}

function Story({ block, media }: { block: Of<'story'>; media: MediaMap }) {
  const { lang } = useI18n()
  const [main] = visibleMedia([block.media], media)
  const [companion] = block.companion ? visibleMedia([block.companion], media) : []
  if (!main) return null
  const group = companion ? [main, companion] : [main]
  // En la versión compacta la imagen ocupa media fila y el texto respira más.
  const mediaCols = block.compact ? `lg:col-span-6 lg:row-start-1 ${block.flip ? 'lg:col-start-7' : ''}` : `lg:col-span-8 ${block.flip ? 'lg:order-2' : ''}`
  const textCols = block.compact ? `lg:col-span-5 lg:row-start-1 ${block.flip ? 'lg:col-start-1' : 'lg:col-start-8'}` : `lg:col-span-4 ${block.flip ? 'lg:order-1' : ''}`

  const content = (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`relative ${mediaCols} ${companion ? 'pb-0 lg:pb-12' : ''}`}>
        <div className={companion ? 'lg:mr-[19%]' : ''}>
          <CaseMedia item={main} group={group} sizes="(min-width: 1024px) 58vw, 100vw" bare={block.bare} />
        </div>
        {companion && (
          <CaseMedia
            item={companion}
            group={group}
            sizes="(min-width: 1024px) 13rem, 45vw"
            className="mx-auto mt-6 w-[48%] max-w-52 lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[23%]"
          />
        )}
      </Reveal>
      <Reveal delay={100} className={textCols}>
        <p className={`text-xs font-semibold tracking-[0.16em] uppercase ${block.dark ? 'text-[#93d3d0]' : 'text-teal-deep'}`}>{block.label[lang]}</p>
        <h3 className="mt-3 font-serif text-3xl leading-[1.05] font-normal tracking-[-0.015em] text-balance sm:text-4xl">{block.title[lang]}</h3>
        <p className={`mt-4 text-pretty ${block.dark ? 'text-[#d7e4e2]' : 'text-muted'}`}>{block.text[lang]}</p>
        {block.points && (
          <ul className="mt-5 space-y-2 text-sm">
            {block.points.map((point) => (
              <li key={point.es} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="text-[#f2abbc]">✦</span>
                {point[lang]}
              </li>
            ))}
          </ul>
        )}
        {block.chips && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {block.chips.map((chip) => (
              <li key={chip.es} className={`rounded-full border px-2.5 py-1 text-xs ${block.dark ? 'border-[#d7e4e2]/30' : 'border-ink/20'}`}>
                {chip[lang]}
              </li>
            ))}
          </ul>
        )}
        {block.note && (
          <Handnote className={`mt-5 ${block.dark ? '!text-[#f2abbc]' : ''}`} tilt={-2}>
            {block.note[lang]}
          </Handnote>
        )}
      </Reveal>
    </div>
  )

  if (!block.dark) return content
  return <div className="-mx-5 bg-[#12302f] px-5 py-12 text-[#f7f6f5] sm:-mx-8 sm:px-8 sm:py-16 lg:mx-0 lg:rounded-[0.5rem] lg:p-14">{content}</div>
}

function Phones({ block, media }: { block: Of<'phones'>; media: MediaMap }) {
  const { lang } = useI18n()
  const items = visibleMedia(block.media, media)
  if (!items.length) return null

  return (
    <div className="grid items-center gap-8 rounded-[0.5rem] bg-rose-soft/45 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
      <Reveal className="lg:col-span-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-rose-deep uppercase">{block.label[lang]}</p>
        <h3 className="mt-3 font-serif text-3xl leading-[1.05] font-normal tracking-[-0.015em] text-balance sm:text-4xl">{block.title[lang]}</h3>
        <p className="mt-4 text-muted text-pretty">{block.text[lang]}</p>
      </Reveal>
      <Reveal delay={100} className="lg:col-span-8">
        <div className="mx-auto grid max-w-2xl grid-cols-3 items-start gap-2 sm:gap-6">
          {items.map((item, i) => (
            <CaseMedia key={item.id} item={item} group={items} sizes="(min-width: 768px) 13rem, 30vw" className={i === 1 ? 'mt-5 sm:mt-10' : ''} />
          ))}
        </div>
      </Reveal>
    </div>
  )
}

function Principle({ block }: { block: Of<'principle'> }) {
  const { lang } = useI18n()
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-semibold tracking-[0.16em] text-teal-deep uppercase">{block.label[lang]}</p>
      <p className="mt-4 font-serif text-3xl leading-[1.15] font-light text-balance sm:text-4xl">{block.text[lang]}</p>
      <Handnote className="mt-4" tilt={-2}>
        {block.note[lang]}
      </Handnote>
    </Reveal>
  )
}

// Carrusel con scroll nativo: funciona con el dedo, el trackpad y los botones.
function Carousel({ block, media }: { block: Of<'carousel'>; media: MediaMap }) {
  const { t, lang } = useI18n()
  const trackRef = useRef<HTMLUListElement>(null)
  const items = visibleMedia(block.items, media)
  if (!items.length) return null
  const heading = block.label && block.title && block.text && (
    <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className={`${eyebrow} text-teal-deep`}>{block.label[lang]}</p>
        <h3 className={blockTitle}>{block.title[lang]}</h3>
      </div>
      <p className="text-muted text-pretty lg:col-span-6 lg:col-start-7 lg:self-end">{block.text[lang]}</p>
    </div>
  )

  const move = (direction: number) => {
    const track = trackRef.current
    if (!track) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' })
  }
  const button = 'grid size-11 place-items-center rounded-full border border-ink/20 bg-card transition-colors hover:border-ink'

  return (
    <Reveal>
      {heading}
      <section aria-roledescription="carousel" aria-label={t('case.carousel')}>
        {/* Misma altura para todas las piezas en cada breakpoint: el ancho sale de la proporción original, sin recortes */}
        <ul
          ref={trackRef}
          className={`-mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overflow-y-hidden scroll-smooth px-5 pb-4 [--piece-h:min(20rem,58svh)] [scrollbar-width:thin] sm:-mx-8 sm:gap-6 sm:px-8 sm:[--piece-h:23rem] lg:mx-0 lg:px-0 lg:[--piece-h:26rem] ${block.bare ? 'lg:[--piece-h:21rem]!' : ''}`}
        >
          {items.map((item) => (
            <li key={item.id} className="shrink-0 snap-center lg:snap-start" style={{ width: `calc(var(--piece-h) * (${item.ratio}))` }}>
              <CaseMedia item={item} group={items} sizes="(min-width: 1024px) 21rem, (min-width: 640px) 18.5rem, 16rem" caption bare={block.bare} />
            </li>
          ))}
        </ul>
        {items.length > 1 && (
          <div className={`mt-3 flex justify-end gap-2 ${block.bare ? 'lg:hidden' : ''}`}>
            <button type="button" onClick={() => move(-1)} className={button}>
              <FiChevronLeft aria-hidden="true" className="size-5" />
              <span className="sr-only">{t('case.carouselPrev')}</span>
            </button>
            <button type="button" onClick={() => move(1)} className={button}>
              <FiChevronRight aria-hidden="true" className="size-5" />
              <span className="sr-only">{t('case.carouselNext')}</span>
            </button>
          </div>
        )}
      </section>
    </Reveal>
  )
}

function Stack({ block }: { block: Of<'stack'> }) {
  const { t, lang } = useI18n()
  return (
    <Reveal>
      <h3 className="font-serif text-lg text-teal-deep italic">{t('modal.tools')}</h3>
      <ul className="mt-4 grid grid-cols-2 border-t border-l border-ink/15 lg:grid-cols-3">
        {block.items.map((item) => (
          <li key={item.name} className="border-r border-b border-ink/15 p-4 sm:p-5">
            <p className="font-serif text-lg leading-tight sm:text-2xl">{item.name}</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{item.value[lang]}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

function Highlights({ items }: { items?: string[] }) {
  const { t } = useI18n()
  if (!items?.length) return null
  return (
    <Reveal className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
      <h3 className="shrink-0 font-serif text-lg text-teal-deep italic">{t('modal.highlights')}</h3>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        {items.map((item) => (
          <li key={item} className="flex items-baseline gap-2">
            <span aria-hidden="true" className="text-rose">✦</span>
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
