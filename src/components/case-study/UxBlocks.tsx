import { FiMaximize2 } from 'react-icons/fi'
import { useI18n } from '../../i18n/useI18n'
import type { Localized } from '../../types/caseStudy'
import { Reveal } from '../ui/Reveal'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { BlockText, blockTitle, eyebrow, type Of } from './CaseBlocks'
import { CaseMedia } from './CaseMedia'
import { useLightbox, visibleMedia, type MediaMap } from './mediaResolver'

// Bloques para casos de proceso UX: investigación, definición, arquitectura, flujos y pruebas.
// Leen los colores del tema del caso, así que funcionan sobre papel y sobre los tramos oscuros.

const pad = (n: number) => String(n).padStart(2, '0')
const darkPanel = 'case-night -mx-5 px-5 py-12 sm:-mx-8 sm:px-8 sm:py-16 lg:mx-0 lg:rounded-[0.5rem] lg:p-14'

/** Encabezado de bloque a dos columnas: título a la izquierda, texto a la derecha */
function SplitHeading({ label, title, text, children }: { label: Localized; title: Localized; text: Localized; children?: React.ReactNode }) {
  const { lang } = useI18n()
  return (
    <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className={`${eyebrow} text-teal-deep`}>{label[lang]}</p>
        <h3 className={blockTitle}>{title[lang]}</h3>
      </div>
      <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
        <p className="text-muted text-pretty">{text[lang]}</p>
        {children}
      </div>
    </Reveal>
  )
}

/** Abre en el visor la versión original de un diagrama redibujado */
function OriginalButton({ id, media, label }: { id?: string; media: MediaMap; label?: Localized }) {
  const { t, lang } = useI18n()
  const openLightbox = useLightbox()
  const items = id ? visibleMedia([id], media).filter((m) => m.available) : []
  if (!items.length) return null
  return (
    <button
      type="button"
      onClick={() => openLightbox(items, 0)}
      className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium transition-colors hover:border-rose hover:text-rose-deep"
    >
      <FiMaximize2 aria-hidden="true" className="size-4" />
      {label ? label[lang] : t('case.original')}
    </button>
  )
}

// Qué se investigó: una línea numerada, sin tarjetas.
export function Methods({ block }: { block: Of<'methods'> }) {
  const { lang } = useI18n()
  return (
    <Reveal>
      <ol className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        {block.items.map((item, i) => (
          <li key={item.name.es} className="border-line py-6 sm:pr-6 lg:px-6 lg:first:pl-0 lg:not-last:border-r">
            <span className="font-serif text-sm text-rose-deep italic">{pad(i + 1)}</span>
            <h3 className="mt-2 font-serif text-2xl leading-tight font-normal tracking-tight">{item.name[lang]}</h3>
            <p className="mt-2 text-sm text-muted text-pretty">{item.text[lang]}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

// Hallazgos: qué se encontró, de dónde salió y qué decisión de diseño generó.
export function Insights({ block }: { block: Of<'insights'> }) {
  const { lang } = useI18n()
  return (
    <div className={darkPanel}>
      <SplitHeading label={block.label} title={block.title} text={block.text} />
      <ol className="mt-10 lg:mt-12">
        {block.items.map((item, i) => (
          <Reveal as="li" key={item.finding.es} delay={i * 80} className="grid gap-5 border-t border-line py-8 lg:grid-cols-12 lg:gap-10">
            <span aria-hidden="true" className="font-serif text-4xl leading-none text-rose-deep italic lg:col-span-1">
              {pad(i + 1)}
            </span>
            <div className="lg:col-span-6">
              <p className="inline-block rounded-full border border-rose/60 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.12em] text-teal-deep uppercase">
                {item.evidence[lang]}
              </p>
              <p className="mt-4 font-serif text-xl leading-snug font-light text-pretty sm:text-2xl">{item.finding[lang]}</p>
            </div>
            <div className="self-start rounded-[0.4rem] border-l-2 border-rose bg-white/5 p-5 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-teal-deep uppercase">
                <span aria-hidden="true">→ </span>
                {lang === 'en' ? 'Design response' : 'En el diseño'}
              </p>
              <p className="mt-2 text-sm text-pretty">{item.decision[lang]}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

// User personas: foto, perfil, necesidad y frustración. Lo justo para entender para quién se diseñó.
export function Personas({ block, media }: { block: Of<'personas'>; media: MediaMap }) {
  const { lang } = useI18n()
  return (
    <div>
      <SplitHeading label={block.label} title={block.title} text={block.text} />
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
        {block.items.map((persona, i) => {
          const photo = media.get(persona.photo)
          return (
            <Reveal as="li" key={persona.name} delay={i * 100} className="overflow-hidden rounded-[0.5rem] border border-line bg-card shadow-[0_1.2rem_2.4rem_-2rem_rgb(20_20_20/0.5)]">
              {photo?.available && (
                <div className="aspect-[16/9] overflow-hidden bg-wall">
                  <ResponsiveImage image={{ base: photo.base, alt: photo.alt }} sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full object-cover object-[50%_30%]" />
                </div>
              )}
              <div className="p-6 sm:p-8">
                <h4 className="font-serif text-3xl leading-none font-normal tracking-tight">{persona.name}</h4>
                <p className="mt-2 text-sm text-muted">{persona.profile[lang]}</p>
                <dl className="mt-6 space-y-4 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="font-serif text-teal-deep italic">{lang === 'en' ? 'Needs' : 'Necesita'}</dt>
                    <dd className="mt-1 text-pretty">{persona.need[lang]}</dd>
                  </div>
                  <div>
                    <dt className="font-serif text-teal-deep italic">{lang === 'en' ? 'Pain point' : 'Le frustra'}</dt>
                    <dd className="mt-1 text-muted text-pretty">{persona.pain[lang]}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </div>
  )
}

// MVP: lo imprescindible destacado, lo deseable en segundo plano.
export function Priorities({ block }: { block: Of<'priorities'> }) {
  const { lang } = useI18n()
  const groups = [
    { key: 'must', title: block.mustLabel?.[lang] ?? (lang === 'en' ? 'Must-have' : 'Imprescindibles'), items: block.must, strong: true },
    { key: 'nice', title: block.niceLabel?.[lang] ?? (lang === 'en' ? 'Nice-to-have' : 'Deseables'), items: block.nice, strong: false },
  ]
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-4">
        <BlockText label={block.label} title={block.title} text={block.text} />
      </Reveal>
      <Reveal delay={100} className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {groups.map((group) => (
          <section
            key={group.key}
            aria-label={group.title}
            className={`rounded-[0.5rem] p-6 sm:p-7 ${group.strong ? 'bg-rose-soft/60 shadow-[inset_0_0_0_1px_var(--color-rose)]' : 'border border-dashed border-ink/25'}`}
          >
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-2xl">{group.title}</span>
              <span className="font-mono text-xs text-muted">{group.items.length}</span>
            </p>
            <ul className={`mt-5 space-y-2.5 text-sm ${group.strong ? '' : 'text-muted'}`}>
              {group.items.map((item) => (
                <li key={item.es} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className={`size-2 shrink-0 translate-y-[-0.05em] rounded-full ${group.strong ? 'bg-rose' : 'border border-ink/40'}`} />
                  {item[lang]}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Reveal>
    </div>
  )
}

// Árbol de información redibujado: cada rama legible sin zoom; el original queda a un clic.
export function Tree({ block, media }: { block: Of<'tree'>; media: MediaMap }) {
  const { lang } = useI18n()
  return (
    <div>
      <SplitHeading label={block.label} title={block.title} text={block.text}>
        <OriginalButton id={block.original} media={media} />
      </SplitHeading>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {block.branches.map((branch, i) => (
          <Reveal as="li" key={branch.name.es} delay={i * 70} className="rounded-[0.5rem] border border-line bg-card p-5">
            <p className="inline-block rounded-full bg-rose px-3 py-1 text-sm font-semibold text-[var(--color-on-accent,white)]">{branch.name[lang]}</p>
            <ul className="mt-4 space-y-3 border-l-2 border-rose/35 pl-4">
              {branch.items.map((item) => (
                <li key={item.name.es} className="text-sm">
                  <span className="font-medium">{item.name[lang]}</span>
                  {item.children && (
                    <ul className="mt-1 space-y-0.5 text-xs text-muted">
                      {item.children.map((child) => (
                        <li key={child.es}>
                          <span aria-hidden="true" className="text-rose-deep">↳ </span>
                          {child[lang]}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

const stepKinds = {
  screen: { es: 'Pantalla', en: 'Screen' },
  action: { es: 'Acción', en: 'Action' },
  decision: { es: 'Decisión', en: 'Decision' },
}

function StepNode({ kind, children }: { kind: keyof typeof stepKinds; children: React.ReactNode }) {
  if (kind === 'screen') return <span className="inline-block rounded-[0.3rem] bg-rose px-3 py-1.5 text-sm font-semibold text-[var(--color-on-accent,white)]">{children}</span>
  if (kind === 'action')
    return (
      <span className="inline-block -skew-x-12 border-2 border-rose px-3 py-1 text-sm">
        <span className="inline-block skew-x-12">{children}</span>
      </span>
    )
  return (
    <span className="inline-flex items-center gap-2 text-sm italic">
      <span aria-hidden="true" className="size-3 shrink-0 rotate-45 border-2 border-teal-deep" />
      {children}
    </span>
  )
}

// User flow por etapas, con la misma gramática que el diagrama original: pantallas, acciones y decisiones.
export function Userflow({ block, media }: { block: Of<'userflow'>; media: MediaMap }) {
  const { lang, t } = useI18n()
  return (
    <div>
      <SplitHeading label={block.label} title={block.title} text={block.text}>
        <OriginalButton id={block.original} media={media} />
      </SplitHeading>
      <ol aria-label={t('case.steps')} className="mt-10 grid gap-4 lg:grid-cols-3">
        {block.phases.map((phase, i) => (
          <Reveal as="li" key={phase.title.es} delay={i * 90} className="rounded-[0.5rem] border border-line bg-card p-5 sm:p-6">
            <p className={`${eyebrow} text-teal-deep`}>
              <span className="mr-2 font-serif text-base font-normal tracking-normal text-rose-deep normal-case italic">{pad(i + 1)}</span>
              {phase.title[lang]}
            </p>
            <ol className="mt-5">
              {phase.steps.map((step, j) => (
                <li key={step.label.es} className="relative pb-4 pl-5 last:pb-0">
                  {/* Hilo del recorrido */}
                  <span aria-hidden="true" className={`absolute top-3 left-0 w-px bg-rose/40 ${j === phase.steps.length - 1 ? 'h-0' : 'h-full'}`} />
                  <span aria-hidden="true" className="absolute top-2.5 -left-[3px] size-[7px] rounded-full bg-rose" />
                  <span className="sr-only">{stepKinds[step.kind][lang]}: </span>
                  <StepNode kind={step.kind}>{step.label[lang]}</StepNode>
                  {step.note && <p className="mt-1.5 text-xs text-muted">{step.note[lang]}</p>}
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-5">
        <p aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-3">
          {(Object.keys(stepKinds) as (keyof typeof stepKinds)[]).map((kind) => (
            <StepNode key={kind} kind={kind}>
              {stepKinds[kind][lang]}
            </StepNode>
          ))}
        </p>
      </Reveal>
    </div>
  )
}

// Evolución de wireframes: la misma pantalla en cada etapa, todas a la misma altura y sin recortes.
export function Evolution({ block, media }: { block: Of<'evolution'>; media: MediaMap }) {
  const { lang } = useI18n()
  return (
    <div>
      <SplitHeading label={block.label} title={block.title} text={block.text} />
      <div className="mt-10 space-y-10 lg:space-y-12">
        {block.rows.map((row) => {
          const items = visibleMedia(row.media, media)
          if (!items.length) return null
          return (
            <Reveal key={row.name.es} className="grid gap-4 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
              <h4 className="font-serif text-2xl font-normal tracking-tight lg:col-span-2">{row.name[lang]}</h4>
              {/* Con cuatro etapas, en mobile van de a dos por fila para que cada pantalla se siga leyendo */}
              <ol
                className={`gap-3 [--evo-h:min(12.5rem,calc((100vw-4rem)/1.55))] sm:flex sm:items-start sm:gap-6 sm:[--evo-h:18rem] lg:col-span-10 lg:[--evo-h:22rem] ${
                  items.length > 3 ? 'grid grid-cols-2 gap-y-5 lg:[--evo-h:19rem]' : 'flex items-start'
                }`}
              >
                {items.map((item, i) => (
                  <li
                    key={item.id}
                    className={`shrink-0 ${items.length > 3 ? 'sm:w-[calc(var(--evo-h)*var(--r))]' : 'w-[calc(var(--evo-h)*var(--r))]'}`}
                    style={{ '--r': item.ratio } as React.CSSProperties}
                  >
                    <CaseMedia item={item} group={items} sizes="(min-width: 1024px) 13rem, 30vw" />
                    <p className="mt-2 text-[0.7rem] font-semibold tracking-[0.12em] text-teal-deep uppercase">{block.stages[i]?.[lang]}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

// Antes y después: las dos capturas a la par (apiladas en el celular) y, debajo, la decisión explicada en cuatro pasos.
export function Comparison({ block, media }: { block: Of<'comparison'>; media: MediaMap }) {
  const { lang, t } = useI18n()
  const items = visibleMedia([block.before, block.after], media)
  if (items.length < 2) return null
  const stages = [
    { year: '2023', name: block.beforeLabel[lang] },
    { year: '2026', name: block.afterLabel[lang] },
  ]
  const reasons = [
    { label: t('case.problem'), text: block.problem[lang] },
    { label: t('case.decision'), text: block.decision[lang] },
    { label: t('case.rationale'), text: block.rationale[lang] },
    { label: t('case.benefit'), text: block.benefit[lang] },
  ]

  return (
    <div>
      <Reveal>
        <p className={`${eyebrow} text-teal-deep`}>{block.label[lang]}</p>
        <h3 className={blockTitle}>{block.title[lang]}</h3>
      </Reveal>
      <Reveal delay={80} className="mt-7 grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-8">
        {items.map((item, i) => (
          <div key={item.id}>
            <p className="mb-3 flex items-baseline gap-2.5 text-sm text-muted">
              <span className="font-serif text-2xl leading-none text-rose-deep italic">{stages[i].year}</span>
              {stages[i].name}
            </p>
            <CaseMedia item={item} group={items} sizes="(min-width: 768px) 45vw, 100vw" />
            {item.description && <p className="mt-2.5 text-xs text-muted">{item.description}</p>}
          </div>
        ))}
      </Reveal>
      <Reveal delay={140}>
        <dl className="mt-8 grid gap-6 border-t border-ink pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {reasons.map((reason) => (
            <div key={reason.label}>
              <dt className="font-serif text-teal-deep italic">{reason.label}</dt>
              <dd className="mt-1.5 text-sm text-pretty">{reason.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  )
}

// Un recorrido en pantallas numeradas, con la decisión de UX/UI que lo explica.
export function Flow({ block, media }: { block: Of<'flow'>; media: MediaMap }) {
  const { lang, t } = useI18n()
  const items = visibleMedia(block.screens.map((s) => s.id), media)
  if (!items.length) return null
  const step = (id: string) => block.screens.find((s) => s.id === id)!.step[lang]
  const columns = items.length >= 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-3 lg:max-w-4xl'

  const content = (
    <>
      <SplitHeading label={block.label} title={block.title} text={block.text}>
        {block.decision && (
          <p className="mt-5 border-l-2 border-rose pl-4 text-sm text-pretty">
            <span className="font-semibold text-teal-deep">{lang === 'en' ? 'UX decision. ' : 'Decisión UX. '}</span>
            {block.decision[lang]}
          </p>
        )}
      </SplitHeading>
      <ol aria-label={t('case.steps')} className={`mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 ${columns}`}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 80}>
            <CaseMedia item={item} group={items} sizes="(min-width: 1024px) 16rem, 45vw" />
            <p className="mt-3 flex items-baseline gap-2 text-sm text-pretty">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rose text-xs font-bold text-[var(--color-on-accent,white)]">{i + 1}</span>
              {step(item.id)}
            </p>
          </Reveal>
        ))}
      </ol>
    </>
  )

  return block.dark ? <div className={darkPanel}>{content}</div> : <div>{content}</div>
}

// Prueba de usabilidad: tareas con su tasa de éxito real y lo que dejó la prueba.
export function Testing({ block }: { block: Of<'testing'> }) {
  const { lang } = useI18n()
  const notes = [
    { title: lang === 'en' ? 'What worked' : 'Lo que funcionó', mark: '✓', text: block.worked },
    { title: lang === 'en' ? 'What didn’t' : 'Lo que no funcionó', mark: '✕', text: block.failed },
    { title: lang === 'en' ? 'Recommendations' : 'Recomendaciones', mark: '→', text: block.next },
  ]
  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <BlockText label={block.label} title={block.title} text={block.text} />
          {block.aside && <p className="mt-5 border-l-2 border-rose pl-4 text-sm text-muted text-pretty">{block.aside[lang]}</p>}
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <p className="font-serif text-sm text-teal-deep italic">{lang === 'en' ? 'Task success' : 'Tareas completadas'}</p>
          <ul className="mt-3 border-t border-ink">
            {block.tasks.map((task) => (
              <li key={task.name.es} className="flex items-center justify-between gap-4 border-b border-line py-4">
                <span className="text-pretty">{task.name[lang]}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <span aria-hidden="true" className="flex gap-1.5">
                    {Array.from({ length: task.total }, (_, i) => (
                      <span key={i} className={`size-3.5 rounded-full ${i < task.success ? 'bg-rose' : 'border-2 border-rose/40'}`} />
                    ))}
                  </span>
                  <span className="w-8 text-right font-mono text-sm">
                    {task.success}/{task.total}
                  </span>
                  <span className="sr-only">{lang === 'en' ? 'participants completed it' : 'participantes la completaron'}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal delay={150} className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
        {notes.map((note) => (
          <div key={note.title} className="rounded-[0.5rem] bg-rose-soft/50 p-6">
            <p className="flex items-center gap-2 font-serif text-xl">
              <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-card text-sm text-rose-deep">
                {note.mark}
              </span>
              {note.title}
            </p>
            <p className="mt-3 text-sm text-muted text-pretty">{note.text[lang]}</p>
          </div>
        ))}
      </Reveal>
    </div>
  )
}

// Task flow: la tarea principal como una línea de pasos, con inicio y fin marcados. Horizontal en desktop, vertical en mobile.
export function TaskFlow({ block, media }: { block: Of<'taskflow'>; media: MediaMap }) {
  const { lang } = useI18n()
  return (
    <div>
      <SplitHeading label={block.label} title={block.title} text={block.text}>
        <OriginalButton id={block.original} media={media} label={block.originalLabel} />
      </SplitHeading>
      <Reveal className="mt-10">
        <p className="font-serif text-lg text-teal-deep italic">{block.task[lang]}</p>
        <ol className="mt-5 grid gap-3 lg:grid-flow-col lg:auto-cols-fr lg:gap-0">
          {block.steps.map((step, i) => {
            const edge = i === 0 || i === block.steps.length - 1
            return (
              <li key={step.es} className="relative flex items-center gap-3 lg:flex-col lg:items-stretch lg:gap-0">
                <span
                  className={`flex min-h-14 flex-1 items-center rounded-[0.4rem] px-4 py-3 text-sm text-pretty lg:mr-6 ${
                    edge ? 'border border-dashed border-ink/30 text-muted' : 'bg-rose font-semibold text-[var(--color-on-accent,white)]'
                  }`}
                >
                  {!edge && <span className="mr-2.5 font-mono text-xs opacity-70">{String(i).padStart(2, '0')}</span>}
                  {step[lang]}
                </span>
                {i < block.steps.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 right-1.5 hidden -translate-y-1/2 text-rose-deep lg:block">
                    →
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </Reveal>
    </div>
  )
}

/** Logo suelto (PNG transparente): se escala solo por altura, nunca se deforma */
function Logo({ id, media, className }: { id: string; media: MediaMap; className: string }) {
  const [item] = visibleMedia([id], media)
  if (!item?.available) return null
  return <ResponsiveImage image={{ base: item.base, alt: item.alt }} sizes="(min-width: 1024px) 32rem, 80vw" className={`block w-auto max-w-full object-contain ${className}`} />
}

/** Exploración de nombre y logo: lo descartado en pequeño, la versión elegida con protagonismo */
export function Naming({ block, media }: { block: Of<'naming'>; media: MediaMap }) {
  const { lang } = useI18n()
  return (
    <div className="space-y-10">
      <SplitHeading label={block.label} title={block.title} text={block.text} />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className={`${eyebrow} text-muted`}>{block.explorationsLabel[lang]}</p>
          <ol className="mt-4">
            {block.explorations.map((row, i) => (
              <li key={row.name.es} className="grid gap-4 border-t border-line py-6 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
                <div>
                  <p className="font-serif text-sm text-teal-deep italic">{pad(i + 1)}</p>
                  <p className="mt-1 font-medium">{row.name[lang]}</p>
                  <p className="mt-1 text-sm text-muted">{row.note[lang]}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  {row.logos.map((id) => (
                    <Logo key={id} id={id} media={media} className="h-7 sm:h-8" />
                  ))}
                  {row.icon && <Logo id={row.icon} media={media} className="h-12 sm:h-14" />}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-between rounded-[0.5rem] border border-rose/35 bg-rose-soft p-8 sm:p-10 lg:col-span-5">
          <p className={`${eyebrow} text-teal-deep`}>{block.final.label[lang]}</p>
          <div className="py-12 sm:py-16">
            <Logo id={block.final.logo} media={media} className="mx-auto h-16 sm:h-24 lg:h-20 xl:h-24" />
          </div>
          <div className="flex items-center gap-4 border-t border-line pt-6">
            <Logo id={block.final.icon} media={media} className="h-12 shrink-0" />
            <p className="text-sm text-muted text-pretty">{block.final.iconNote[lang]}</p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
