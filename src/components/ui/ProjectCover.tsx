import type { Project } from '../../types/portfolio'
import { asset } from '../../utils/asset'
import { ResponsiveImage } from './ResponsiveImage'

const accents: Record<NonNullable<Project['accent']>, string> = {
  teal: 'from-teal-deep via-teal to-teal-soft text-white',
  rose: 'from-rose-deep via-rose to-rose-soft text-white',
  ink: 'from-ink via-ink-soft to-teal-deep text-white',
}

interface ProjectCoverProps {
  project: Project
  sizes: string
  className?: string
}

// Muestra la imagen del proyecto; si todavía no tiene, una portada tipográfica con la paleta de marca.
export function ProjectCover({ project, sizes, className = '' }: ProjectCoverProps) {
  if (project.image?.fit === 'contain') {
    // Pensado para imágenes más apaisadas que el cuadro: va a todo el ancho, centrada en alto, y el espacio de
    // arriba y abajo lo llena la misma imagen desenfocada. Los bordes se funden con el fondo para que no haya corte.
    return (
      <div className={`relative grid h-full w-full place-items-center overflow-hidden ${className}`}>
        <img
          src={asset(`${project.image.base}-640.webp`)}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
        />
        <ResponsiveImage
          image={project.image}
          sizes={sizes}
          className="relative h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]"
        />
      </div>
    )
  }

  if (project.image) {
    return <ResponsiveImage image={project.image} sizes={sizes} className={`h-full w-full object-cover ${className}`} />
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full items-end overflow-hidden bg-linear-135 p-6 ${accents[project.accent ?? 'ink']} ${className}`}
    >
      <span className="absolute -top-10 -right-10 size-48 rounded-full bg-white/15 blur-2xl" />
      <span className="relative text-3xl leading-none font-extrabold tracking-tight sm:text-4xl">{project.title}</span>
    </div>
  )
}
