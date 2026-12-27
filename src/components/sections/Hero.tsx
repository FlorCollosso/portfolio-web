import { FiArrowDown, FiDownload, FiMapPin } from 'react-icons/fi'
import type { PetPortrait, Profile, Project, SecretNote } from '../../types/portfolio'
import { track } from '../../analytics/track'
import { useCv } from '../../i18n/useCv'
import { useI18n } from '../../i18n/useI18n'
import { LibraryScene } from '../scene/LibraryScene'
import { ButtonLink } from '../ui/ButtonLink'
import { Handnote } from '../ui/Handnote'

interface HeroProps {
  profile: Profile
  projects: Project[]
  note: SecretNote
  pets: PetPortrait[]
  onOpenProject: (project: Project) => void
}

// Entrada escalonada del texto del inicio
const enter = (delay: string) => ({ animation: `scene-in 1s var(--ease-soft) ${delay} backwards` })

export function Hero({ profile, projects, note, pets, onOpenProject }: HeroProps) {
  const { t } = useI18n()
  const cv = useCv()
  const firstName = profile.name.split(' ')[0]
  const [roleA, roleB] = profile.role.split(/ y | and /)

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden px-4 pt-24 pb-20 sm:px-6 lg:pt-28">
      {/* Manchas de color heredadas del diseño original, ahora más quietas. Se desvanecen antes del borde
          de la sección para que la luz no se corte de golpe */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_45%,transparent_92%)]">
        <div className="absolute -top-40 -left-40 size-120 rounded-full bg-teal/25 blur-3xl dark:bg-teal/10" />
        <div className="absolute top-1/2 right-[-10rem] size-112 rounded-full bg-rose/20 blur-3xl dark:bg-[#ffd79a]/8" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
        <div className="relative">
          {/* La etiqueta y, en desktop, la invitación a la escena: va al final de la columna y su flecha
              cruza el hueco entre columnas hacia la biblioteca */}
          <div className="flex items-start justify-between gap-x-4">
            <p style={enter("0ms")} className="inline-flex shrink-0 -rotate-1 items-center gap-2 rounded-[0.3rem] border border-ink/10 bg-card px-3 py-1.5 text-sm text-ink-soft shadow-[0.15rem_0.15rem_0_var(--color-teal)]">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-teal opacity-60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-teal-deep" />
              </span>
              {t('hero.status')}
            </p>

            <div className="-mt-3 hidden min-w-0 lg:-mr-8 lg:block" style={enter("1.4s")}>
              <Handnote arrow="swoop-right" className="max-w-[13.5rem] text-xl xl:max-w-none" tilt={-4}>
                {t('hero.note')}
              </Handnote>
            </div>
          </div>

          <h1 id="hero-title" className="mt-8 font-serif text-6xl leading-[0.92] font-light tracking-[-0.03em] sm:text-7xl lg:text-[5.4rem]" style={enter("80ms")}>
            {t('hero.hello')} <em className="font-normal text-rose-deep">{firstName}</em>.
          </h1>

          <p className="mt-6 text-sm font-semibold tracking-[0.14em] text-teal-deep uppercase" style={enter("160ms")}>
            {roleA} <span className="font-serif font-normal tracking-normal text-muted normal-case italic">&amp;</span> {roleB}
          </p>

          <p className="mt-5 max-w-lg text-lg text-muted text-pretty sm:text-xl" style={enter("240ms")}>
            <span className="text-ink">{profile.headline}</span> {profile.summary}
          </p>

          <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted" style={enter("300ms")}>
            <FiMapPin aria-hidden="true" /> {profile.location}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3" style={enter("360ms")}>
            <ButtonLink href="#proyectos" icon={<FiArrowDown aria-hidden="true" />}>
              {t('hero.ctaProjects')}
            </ButtonLink>
            <ButtonLink
              href={cv.href}
              download={cv.fileName}
              onClick={() => track('cv_download', { cv_language: cv.lang, click_location: 'hero' })}
              variant="secondary"
              icon={<FiDownload aria-hidden="true" />}
            >
              {t('hero.ctaCv')}
            </ButtonLink>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-xl lg:mr-0 lg:max-w-[min(100%,calc((100svh-9rem)*0.942))]">
          {/* Con las columnas apiladas, la invitación va justo antes de la escena y su flecha baja hacia ella */}
          <div className="mb-4 px-2 lg:hidden" style={enter("600ms")}>
            <Handnote arrow="drop" className="text-xl" tilt={-3}>
              {t('hero.note')}
            </Handnote>
          </div>
          <LibraryScene projects={projects} note={note} pets={pets} onOpenProject={onOpenProject} />
          {/* Sin mouse no hay hover que lo cuente: una línea manuscrita al pie de la escena */}
          <p className="scene-touch-hint mt-4 items-center gap-2 px-2 font-hand text-xl leading-tight text-rose-deep">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="13" r="2.6" className="fill-current" stroke="none" />
              <path d="M6.6 15.4 C 5.2 10.6, 8.4 7.2, 12.2 7.3 C 16.4 7.4, 18.8 11, 17.4 15.2" />
              <path d="M3 17 C 0.8 9.6, 5.8 3.4, 12.3 3.4 C 18.8 3.5, 23 9.8, 21 16.6" className="opacity-50" />
            </svg>
            {t('hero.touchHint')}
          </p>
          <figcaption className="mt-4 flex items-start gap-2 px-2 text-sm text-muted">
            <span aria-hidden="true" className="mt-1.5 inline-block size-2 shrink-0 rotate-45 bg-rose" />
            <span>
              {t('hero.caption')} <span className="font-hand text-lg text-rose-deep">{t('hero.captionSecret')}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
