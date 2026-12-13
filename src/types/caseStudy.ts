import type { Lang } from '../i18n/useI18n'

// Contrato de los casos de estudio. Cada proyecto arma su propia secuencia de bloques,
// así comparten componentes sin tener que verse iguales.

export type Localized = Record<Lang, string>

export type CaseMediaCategory = 'cover' | 'branding' | 'ux-ui' | 'frontend' | 'marketing' | 'results'

export interface CaseMediaItem {
  id: string
  /** Ruta dentro de la carpeta del proyecto, sin sufijo: "branding/logo" → logo-640.webp y logo-1280.webp */
  src: string
  category: CaseMediaCategory
  /** Orden de visualización dentro de su categoría */
  order: number
  /** Proporción real del archivo, p. ej. "16 / 10". Evita saltos de layout y recortes. */
  ratio: string
  /** Marco opcional: barra de navegador o teléfono */
  device?: 'desktop' | 'mobile'
  alt: Localized
  title: Localized
  description?: Localized
  /** Video opcional dentro de la carpeta del proyecto, p. ej. "frontend/tour.mp4". La imagen funciona como póster. */
  video?: string
}

export type GallerySpan = 'full' | 'wide' | 'side' | 'half' | 'third' | 'small'

export type CaseBlock =
  | { type: 'needs'; items: { title: Localized; text: Localized }[] }
  | { type: 'process' }
  | { type: 'gallery'; items: { id: string; span: GallerySpan; drop?: boolean }[] }
  | {
      type: 'story'
      media: string
      companion?: string
      label: Localized
      title: Localized
      text: Localized
      flip?: boolean
      dark?: boolean
      points?: Localized[]
      /** Etiquetas cortas debajo del texto, p. ej. las secciones de un menú */
      chips?: Localized[]
      note?: Localized
      /** Imagen más chica, para contenidos secundarios */
      compact?: boolean
    }
  | { type: 'phones'; media: string[]; label: Localized; title: Localized; text: Localized }
  | { type: 'principle'; label: Localized; text: Localized; note: Localized }
  | { type: 'carousel'; items: string[]; label?: Localized; title?: Localized; text?: Localized }
  | { type: 'stack'; items: { name: string; value: Localized }[] }
  | { type: 'highlights' }
  /** Ficha del proyecto en línea, con una anotación opcional */
  | { type: 'facts'; items: { label: Localized; value: Localized }[]; note?: Localized }
  /** Una pieza protagonista: al costado del texto (split) o a todo el ancho (wide), sobre un panel oscuro si hace falta */
  | { type: 'spotlight'; media: string; label: Localized; title: Localized; text: Localized; note?: Localized; layout?: 'split' | 'wide'; panel?: boolean }
  /** Paleta dibujada desde sus valores reales, con la tipografía en uso */
  | {
      type: 'palette'
      label: Localized
      title: Localized
      text: Localized
      note?: Localized
      colors: { name: Localized; hex: string; role: Localized }[]
      typeface: { name: string; weights: string; media?: string }
    }
  /** Interacción destacada: captura grande con texto y una secuencia de estados debajo */
  | { type: 'sequence'; media: string; label: Localized; title: Localized; text: Localized; points?: Localized[]; note?: Localized; steps: { id: string; caption: Localized }[] }
  /** Cierre en texto: una idea principal, un párrafo y la tecnología en una línea */
  | { type: 'outcome'; lead: Localized; text: Localized; techLabel: Localized; tech: string[]; note?: Localized }

export interface CaseSection {
  id: string
  nav: Localized
  eyebrow: Localized
  titleA: Localized
  titleB: Localized
  intro?: Localized
  note?: Localized
  tone?: 'paper' | 'wall' | 'teal' | 'rose'
  /** Si ninguna imagen está disponible, la sección no se muestra en producción */
  requiresMedia?: boolean
  blocks: CaseBlock[]
}

export interface CaseStudyData {
  projectId: string
  /** Carpeta en /public que contiene las imágenes del caso */
  basePath: string
  subtitle: Localized
  disciplines: Localized[]
  role: Localized
  type: Localized
  /** false oculta las etiquetas y la ficha de la portada, cuando el caso tiene su propio bloque de datos */
  heroMeta?: boolean
  /** Id de la imagen de portada. Si el archivo no existe, se usa la imagen actual del proyecto. */
  cover: string
  media: CaseMediaItem[]
  sections: CaseSection[]
  closing: { titleA: Localized; titleB: Localized; text: Localized; note: Localized }
}
