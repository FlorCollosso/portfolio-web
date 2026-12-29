import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { FiBox, FiChevronDown, FiCode, FiExternalLink, FiFigma, FiFileText, FiX } from 'react-icons/fi'
import { track } from '../../analytics/track'
import { useI18n } from '../../i18n/useI18n'
import type { CaseSection, CaseStudyData } from '../../types/caseStudy'
import type { Project } from '../../types/portfolio'
import { asset } from '../../utils/asset'
import { ButtonLink } from '../ui/ButtonLink'
import { Handnote } from '../ui/Handnote'
import { ProjectCover } from '../ui/ProjectCover'
import { Reveal } from '../ui/Reveal'
import { TitleText } from '../ui/TitleText'
import { CaseBlock } from './CaseBlocks'
import { CaseLightbox, type LightboxState } from './CaseLightbox'
import { CaseMedia } from './CaseMedia'
import { isBlockVisible, isSectionVisible, LightboxContext, resolveMedia, type MediaMap, type ResolvedMedia } from './mediaResolver'

interface CaseStudyProps {
  study: CaseStudyData
  project: Project
  titleId: string
  onClose: () => void
}

const tones: Record<NonNullable<CaseSection['tone']>, string> = {
  paper: 'bg-card',
  wall: 'bg-wall/70',
  teal: 'bg-teal-soft/45',
  rose: 'bg-rose-soft/35',
  night: 'case-night',
}

const gutter = 'px-5 sm:px-8 lg:px-14 xl:px-20'
const sectionDomId = (id: string) => `caso-${id}`

// Un mismo componente para los casos completos y los compactos (study.compact):
// los proyectos secundarios usan la ventana, el lightbox y los bloques de siempre,
// pero sin índice de secciones, con títulos más chicos y menos aire entre capítulos.
export function CaseStudy({ study, project, titleId, onClose }: CaseStudyProps) {
  const { lang } = useI18n()
  const scrollRootRef = useRef<HTMLDivElement>(null)
  const media = useMemo(() => resolveMedia(study, lang), [study, lang])
  const sections = useMemo(() => study.sections.filter((s) => isSectionVisible(s, media)), [study, media])
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const openLightbox = useMemo(() => (items: ResolvedMedia[], index: number) => setLightbox({ items, index }), [])

  return (
    <LightboxContext.Provider value={openLightbox}>
      {/* La ventana no scrollea: el menú ocupa su borde superior y solo el área de abajo se desplaza. */}
      <article
        data-case-theme={study.theme}
        className="mx-auto flex h-full w-full max-w-[92rem] flex-col overflow-clip bg-card text-ink shadow-2xl lg:rounded-[0.6rem]"
      >
        <CaseBar title={project.title} sections={study.compact ? [] : sections} scrollRootRef={scrollRootRef} onClose={onClose} />
        <div
          ref={scrollRootRef}
          data-modal-scroll
          role="region"
          aria-labelledby={titleId}
          tabIndex={0}
          className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none"
        >
          <CaseHero study={study} project={project} media={media} titleId={titleId} />

          {sections.map((section, i) => (
            <CaseSectionView key={section.id} section={section} index={i + 1} media={media} project={project} compact={study.compact} />
          ))}

          <CaseClosing study={study} project={project} />
        </div>
      </article>
      <CaseLightbox
        state={lightbox}
        onMove={(index) => setLightbox((s) => (s ? { ...s, index } : s))}
        onClose={() => setLightbox(null)}
      />
    </LightboxContext.Provider>
  )
}

// Barra superior de la ventana: título, índice del caso y cierre siempre a mano.
function CaseBar({ title, sections, scrollRootRef, onClose }: { title: string; sections: CaseSection[]; scrollRootRef: RefObject<HTMLDivElement | null>; onClose: () => void }) {
  const { t, lang } = useI18n()
  const [active, setActive] = useState('')

  useEffect(() => {
    const root = scrollRootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((e) => e.isIntersecting)
        if (current) setActive(current.target.id)
        else setActive((prev) => (entries.some((e) => e.target.id === prev) ? '' : prev))
      },
      { root, rootMargin: '-25% 0px -70% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(sectionDomId(s.id))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections, scrollRootRef])

  const goTo = (id: string) => {
    const el = document.getElementById(id)
    const root = scrollRootRef.current
    if (!el || !root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = root.scrollTop + el.getBoundingClientRect().top - root.getBoundingClientRect().top
    root.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    el.focus({ preventScroll: true })
  }

  return (
    <div className={`flex h-16 shrink-0 items-center gap-2 border-b sm:gap-4 border-line bg-card/92 backdrop-blur-md ${gutter}`}>
      {/* Con índice, el menú o el desplegable se ubican a la derecha, junto al cierre; sin índice (casos compactos), el cierre se empuja solo */}
      <button type="button" onClick={onClose} className={`order-last grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 bg-card transition-colors hover:border-ink ${sections.length > 0 ? '' : 'ml-auto'}`}>
        <FiX aria-hidden="true" className="size-5" />
        <span className="sr-only">{t('modal.close')}</span>
      </button>
      <p className={`min-w-0 truncate font-serif tracking-tight ${sections.length > 0 ? 'text-lg sm:text-xl' : 'text-xl'}`} aria-hidden="true">{title}</p>

      {/* Los casos compactos se leen de corrido: sin índice */}
      {sections.length > 0 && (
        <>
          <nav aria-label={t('case.sections')} className="ml-auto hidden shrink-0 lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {sections.map((s) => {
                const id = sectionDomId(s.id)
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => goTo(id)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`min-h-11 px-2.5 text-sm underline-offset-[0.45em] transition-colors ${active === id ? 'font-medium text-ink underline decoration-rose decoration-2' : 'text-muted hover:text-ink'}`}
                    >
                      {s.nav[lang]}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <label className="relative ml-auto w-24 shrink-0 min-[390px]:w-32 sm:w-44 lg:hidden">
            <span className="sr-only">{t('case.jump')}</span>
            <select
              value={active}
              onChange={(e) => e.target.value && goTo(e.target.value)}
              className="h-11 w-full cursor-pointer appearance-none truncate rounded-full border border-ink/15 bg-card pr-8 pl-3.5 text-sm text-ellipsis transition-colors hover:border-ink sm:pr-10 sm:pl-4"
            >
              <option value="">{t('case.index')}</option>
              {sections.map((s) => (
                <option key={s.id} value={sectionDomId(s.id)}>
                  {s.nav[lang]}
                </option>
              ))}
            </select>
            <FiChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 sm:right-4 -translate-y-1/2" />
          </label>
        </>
      )}
    </div>
  )
}

function CaseHero({ study, project, media, titleId }: { study: CaseStudyData; project: Project; media: MediaMap; titleId: string }) {
  const { t, lang } = useI18n()
  const cover = media.get(study.cover)
  const showMeta = study.heroMeta !== false
  const compact = study.compact
  // Sin año documentado, el dato no se muestra
  const facts = [
    { label: t('case.period'), value: project.year },
    { label: t('case.role'), value: study.role[lang] },
    { label: t('case.type'), value: study.type[lang] },
  ].filter((fact) => fact.value)

  return (
    <header className={`pt-10 sm:pt-14 ${showMeta ? (compact ? 'pb-10 lg:pb-14' : 'pb-14 lg:pb-20') : 'pb-6 lg:pb-8'} ${gutter}`}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-teal-deep uppercase">{t('case.eyebrow')}</p>
          <h2 id={titleId} className={`mt-3 font-serif leading-[0.92] font-normal tracking-[-0.03em] ${compact ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-6xl sm:text-7xl lg:text-8xl'}`}>
            {project.title}
          </h2>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug font-light text-ink-soft text-pretty sm:text-2xl">{study.subtitle[lang]}</p>
          {study.heroLive && project.links.live && (
            <ButtonLink
              href={project.links.live}
              external
              className="mt-6"
              onClick={() => track('project_external_click', { project_id: project.id, link_type: 'live' })}
              icon={<FiExternalLink aria-hidden="true" />}
            >
              {t('modal.live')}
            </ButtonLink>
          )}
          {project.links.model && (
            <ButtonLink
              href={asset(project.links.model)}
              external
              className="mt-6"
              onClick={() => track('project_external_click', { project_id: project.id, link_type: 'model' })}
              icon={<FiBox aria-hidden="true" />}
            >
              {t('case.model')}
            </ButtonLink>
          )}
        </div>
        {showMeta && (
          <ul className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            {study.disciplines.map((d) => (
              <li key={d.es} className="rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium">
                {d[lang]}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={`relative ${compact ? 'mt-8 lg:mt-10' : 'mt-10 lg:mt-12'}`}>
        <span aria-hidden="true" className="absolute inset-0 rotate-1 rounded-[0.4rem] bg-teal-soft" />
        {cover?.available ? (
          <CaseMedia item={cover} sizes="(min-width: 1472px) 84rem, 100vw" className="relative" />
        ) : (
          <div className="relative aspect-4/3 overflow-hidden rounded-[0.4rem] shadow-[0_1.5rem_3rem_-1.8rem_rgb(20_20_20/0.5)] sm:aspect-16/9">
            <ProjectCover project={project} sizes="(min-width: 1472px) 84rem, 100vw" />
          </div>
        )}
      </div>

      {showMeta && (
        <dl className={`mt-10 grid gap-6 border-t border-ink pt-6 ${facts.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-serif text-sm text-teal-deep italic">{fact.label}</dt>
              <dd className="mt-1 text-pretty">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  )
}

function CaseSectionView({ section, index, media, project, compact }: { section: CaseSection; index: number; media: MediaMap; project: Project; compact?: boolean }) {
  const { lang } = useI18n()
  const headingId = `${sectionDomId(section.id)}-title`
  const tight = section.compact || compact

  return (
    <section
      id={sectionDomId(section.id)}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`outline-none ${tight ? 'pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16' : 'py-16 sm:py-20 lg:py-28'} ${gutter} ${tones[section.tone ?? 'paper']}`}
    >
      <Reveal className={`grid gap-5 lg:grid-cols-12 lg:gap-10 ${tight ? 'mb-8 lg:mb-10' : 'mb-10 lg:mb-16'}`}>
        <div className="lg:col-span-6">
          <p className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-teal-deep uppercase">
            <span className="font-serif text-xl font-normal tracking-normal text-rose-deep normal-case italic">{String(index).padStart(2, '0')}</span>
            {section.eyebrow[lang]}
          </p>
          <h2 id={headingId} className={`mt-3 font-serif leading-[1.02] font-normal tracking-[-0.02em] text-balance ${compact ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'}`}>
            <TitleText text={section.title[lang]} />
          </h2>
        </div>
        {(section.intro || section.note) && (
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            {section.intro && <p className="text-lg text-muted text-pretty">{section.intro[lang]}</p>}
            {section.note && (
              <Handnote className="mt-3" tilt={-2}>
                {section.note[lang]}
              </Handnote>
            )}
          </div>
        )}
      </Reveal>

      <div className={compact ? 'space-y-12 lg:space-y-16' : 'space-y-16 lg:space-y-24'}>
        {section.blocks
          .filter((block) => isBlockVisible(block, media))
          .map((block, i) => (
            <CaseBlock key={`${block.type}-${i}`} block={block} media={media} project={project} />
          ))}
      </div>
    </section>
  )
}

function CaseClosing({ study, project }: { study: CaseStudyData; project: Project }) {
  const { t, lang } = useI18n()
  const { live, code, prototype, caseStudy, model } = project.links
  // En los casos compactos, la presentación original publicada también cierra el caso
  const original = study.compact && !prototype ? caseStudy : undefined
  if (!live && !code && !prototype && !original && !model) return null
  const trackLink = (link_type: 'live' | 'code' | 'prototype' | 'case_study' | 'model') => () =>
    track('project_external_click', { project_id: project.id, link_type })

  return (
    <footer className={`border-t border-line bg-rose-soft/40 py-14 lg:py-20 ${gutter}`}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-serif text-4xl leading-none font-normal tracking-[-0.02em] sm:text-5xl">
            <TitleText text={study.closing.title[lang]} />
          </h2>
          <p className="mt-3 text-muted">{study.closing.text[lang]}</p>
          {study.closing.note && (
            <Handnote className="mt-2" tilt={-2}>
              {study.closing.note[lang]}
            </Handnote>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {live && (
            <ButtonLink href={live} external onClick={trackLink('live')} icon={<FiExternalLink aria-hidden="true" />}>
              {t('modal.live')}
            </ButtonLink>
          )}
          {code && (
            <ButtonLink href={code} external onClick={trackLink('code')} variant="secondary" icon={<FiCode aria-hidden="true" />}>
              {t('modal.code')}
            </ButtonLink>
          )}
          {model && (
            <ButtonLink href={asset(model)} external onClick={trackLink('model')} icon={<FiBox aria-hidden="true" />}>
              {t('case.model')}
            </ButtonLink>
          )}
          {original && (
            <ButtonLink href={original} external onClick={trackLink('case_study')} icon={<FiFileText aria-hidden="true" />}>
              {t('case.presentation')}
            </ButtonLink>
          )}
          {/* Proyectos de diseño: el prototipo real es la acción principal y la presentación original, la secundaria */}
          {prototype && (
            <ButtonLink href={prototype} external onClick={trackLink('prototype')} icon={<FiFigma aria-hidden="true" />}>
              {t('case.prototype')}
            </ButtonLink>
          )}
          {prototype && caseStudy && (
            <ButtonLink href={caseStudy} external onClick={trackLink('case_study')} variant="secondary" icon={<FiFileText aria-hidden="true" />}>
              {t('case.presentation')}
            </ButtonLink>
          )}
        </div>
      </div>
    </footer>
  )
}
