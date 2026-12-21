import '@fontsource-variable/montserrat'
import '@fontsource-variable/open-sans'
import type { CSSProperties } from 'react'
import { useI18n } from '../../i18n/useI18n'
import type { CaseBlock } from '../../types/caseStudy'
import { Handnote } from '../ui/Handnote'
import { Reveal } from '../ui/Reveal'

type Block = Extract<CaseBlock, { type: 'typeface' }>

// Tamaños de cada nivel: proporcionales a los del sitio, ajustados a la escala del caso de estudio
const SIZES: Record<Block['levels'][number]['size'], string> = {
  display: 'text-[1.75rem] leading-[1.1] sm:text-4xl',
  subhead: 'text-xl leading-snug sm:text-2xl',
  title: 'text-xl leading-tight',
  body: 'max-w-[34rem] text-base leading-relaxed',
  caption: 'inline-block rounded-full border border-ink/15 px-3.5 py-1 text-sm',
}

/** Resalta la palabra clave en el color de acento, como hace la marca en sus títulos */
function withAccent(sample: string, accent: string | undefined, color: Block['accentColor']) {
  if (!accent || !sample.includes(accent)) return sample
  const [before, after] = sample.split(accent)
  return (
    <>
      {before}
      <span className="text-(--accent) dark:text-(--accent-dark)" style={{ '--accent': color.light, '--accent-dark': color.dark } as CSSProperties}>
        {accent}
      </span>
      {after}
    </>
  )
}

// Resumen tipográfico en texto real: la familia, los pesos que arman la jerarquía y tres niveles de uso.
// Sin caja ni fondo propio, para que pese lo mismo que el logo y la paleta.
export function TypeSpecimen({ block }: { block: Block }) {
  const { lang } = useI18n()
  const font: CSSProperties = { fontFamily: `'${block.family} Variable', '${block.family}', sans-serif` }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="min-w-0 lg:col-span-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-teal-deep uppercase">{block.label[lang]}</p>
        <h3 className="mt-3 font-serif text-3xl leading-[1.05] font-normal tracking-[-0.015em] text-balance sm:text-4xl">{block.title[lang]}</h3>
        <p className="mt-4 text-muted text-pretty">{block.text[lang]}</p>
        {block.note && (
          <Handnote className="mt-4" tilt={-2}>
            {block.note[lang]}
          </Handnote>
        )}
      </Reveal>

      <Reveal delay={100} className="min-w-0 lg:col-span-8">
        <div style={font} className="text-ink">
          {/* Familia: muestra grande, nombre y una línea de caracteres */}
          <div className="flex items-end gap-6 border-b border-ink pb-5 sm:gap-8">
            <p aria-hidden="true" className="text-[4.25rem] leading-[0.8] sm:text-[5.5rem]" style={{ fontWeight: 900 }}>
              Aa
            </p>
            <div className="min-w-0">
              <p className="text-2xl leading-none sm:text-3xl" style={{ fontWeight: 800 }}>
                {block.family}
              </p>
              <p className="mt-2 font-sans text-sm text-muted">{block.meta[lang]}</p>
              <p aria-hidden="true" className="mt-1.5 truncate text-sm text-muted" style={{ fontWeight: 500 }}>
                Aa Bb Cc Dd Ee Ññ Oo · 0123456789
              </p>
            </div>
          </div>

          {/* Los pesos que construyen la jerarquía, en una sola fila */}
          <ul className="grid grid-cols-4 gap-3 border-b border-ink/15 py-5" aria-label={lang === 'en' ? 'Key weights' : 'Pesos clave'}>
            {block.weights.map((w) => (
              <li key={w.weight}>
                <span aria-hidden="true" className="block text-3xl leading-none sm:text-4xl" style={{ fontWeight: w.weight }}>
                  Ag
                </span>
                <span className="mt-2 block font-sans text-xs text-muted">
                  {w.name} <span className="tabular-nums">{w.weight}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* Tres niveles de lectura, con textos reales del sitio */}
          <ol className="divide-y divide-ink/10">
            {block.levels.map((level) => (
              <li key={level.level.es} className="grid gap-1.5 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4">
                <div className="font-sans">
                  <p className="text-xs font-semibold tracking-[0.14em] text-teal-deep uppercase">{level.level[lang]}</p>
                  <p className="mt-0.5 text-xs text-muted">{level.spec[lang]}</p>
                </div>
                <p
                  className={`${SIZES[level.size]} ${level.caps ? 'uppercase' : ''}`}
                  style={{ fontWeight: level.weight, ...(level.family ? { fontFamily: `'${level.family} Variable', '${level.family}', sans-serif` } : {}) }}
                >
                  {withAccent(level.sample, level.accent, block.accentColor)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </div>
  )
}
