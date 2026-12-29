import type { Lang } from '../i18n/useI18n'

// Contrato de los casos de estudio. Cada proyecto arma su propia secuencia de bloques,
// así comparten componentes sin tener que verse iguales.

export type Localized = Record<Lang, string>

export type CaseMediaCategory = 'cover' | 'branding' | 'ux-ui' | 'frontend' | 'marketing' | 'results' | 'research' | 'ux-process' | 'ui-design' | 'prototype' | 'editorial'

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
  /** Captura con mucho detalle: ampliada en el celular ocupa todo el alto y se recorre hacia los costados */
  pan?: boolean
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
      /** Sin marco ni fondo: para piezas recortadas con transparencia */
      bare?: boolean
    }
  | { type: 'phones'; media: string[]; label: Localized; title: Localized; text: Localized }
  | { type: 'principle'; label: Localized; text: Localized; note: Localized }
  | { type: 'carousel'; items: string[]; label?: Localized; title?: Localized; text?: Localized; bare?: boolean }
  | { type: 'stack'; items: { name: string; value: Localized }[] }
  | { type: 'highlights' }
  /** Ficha del proyecto en línea, con una anotación opcional */
  | { type: 'facts'; items: { label: Localized; value: Localized }[]; note?: Localized }
  /** Una pieza protagonista: al costado del texto (split) o a todo el ancho (wide), sobre un panel oscuro si hace falta */
  | { type: 'spotlight'; media: string; label: Localized; title: Localized; text: Localized; note?: Localized; layout?: 'split' | 'wide'; panel?: boolean; reverse?: boolean; bare?: boolean }
  /** Paleta dibujada desde sus valores reales */
  | {
      type: 'palette'
      label: Localized
      title: Localized
      text: Localized
      note?: Localized
      colors: { name: Localized; hex: string; role: Localized }[]
      /** Columnas en escritorio; por defecto 5 */
      columns?: 6
    }
  /** Muestrario tipográfico en texto real: pesos y niveles de uso, con la fuente de la marca */
  | {
      type: 'typeface'
      label: Localized
      title: Localized
      text: Localized
      note?: Localized
      /** Nombre de la familia; tiene que estar cargada en la página (ver TypeSpecimen) */
      family: string
      meta: Localized
      /** Pesos que usa la marca, con su nombre */
      weights: { weight: number; name: string }[]
      /** Niveles de lectura. accent marca la palabra que va en el color de acento, como en la marca */
      levels: { level: Localized; spec: Localized; sample: string; accent?: string; weight: number; size: 'display' | 'subhead' | 'title' | 'body' | 'caption'; family?: string; caps?: boolean }[]
      /** Color de acento de la palabra destacada: uno legible sobre fondo claro y otro para el modo noche */
      accentColor: { light: string; dark: string }
    }
  /** Interacción destacada: captura grande con texto y una secuencia de estados debajo */
  | {
      type: 'sequence'
      media: string
      label: Localized
      title: Localized
      text: Localized
      /** Decisiones de diseño: un nombre corto y su porqué */
      decisions?: { title: Localized; text: Localized }[]
      /** Enlaces externos, en una pestaña nueva: el primero es la acción principal */
      links?: { url: string; label: Localized }[]
    }
  /** Cierre en texto: una idea principal, un párrafo y la tecnología en una línea */
  | {
      type: 'outcome'
      lead: Localized
      text: Localized
      /** Firma manuscrita que cierra el caso, con una frase breve al lado */
      signoff?: { note: Localized; text: Localized }
    }

  /** Qué se investigó: métodos en una línea numerada */
  | { type: 'methods'; items: { name: Localized; text: Localized }[] }
  /** Hallazgos de investigación y la decisión de diseño que generó cada uno */
  | {
      type: 'insights'
      label: Localized
      title: Localized
      text: Localized
      items: { evidence: Localized; finding: Localized; decision: Localized }[]
    }
  /** User personas con su necesidad y su frustración principal */
  | {
      type: 'personas'
      label: Localized
      title: Localized
      text: Localized
      items: { photo: string; name: string; profile: Localized; need: Localized; pain: Localized }[]
    }
  /** Priorización de funcionalidades: imprescindibles y deseables */
  | {
      type: 'priorities'
      label: Localized
      title: Localized
      text: Localized
      must: Localized[]
      nice: Localized[]
      /** Nombres propios de cada grupo, si el proyecto los usó (p. ej. "Fuera del MVP") */
      mustLabel?: Localized
      niceLabel?: Localized
    }
  /** Task flow: la tarea principal en pasos lineales; el user flow completo queda a un clic */
  | {
      type: 'naming'
      label: Localized
      title: Localized
      text: Localized
      explorationsLabel: Localized
      /** Nombres y variantes descartadas, de menor peso visual */
      explorations: { name: Localized; note: Localized; logos: string[]; icon?: string }[]
      /** Versión elegida, con más protagonismo */
      final: { label: Localized; logo: string; icon: string; iconNote: Localized }
    }
  /** Revista hojeable: las páginas en orden de lectura, de la tapa a la contratapa */
  | { type: 'magazine'; label: Localized; title: Localized; text: Localized; pages: string[]; note?: Localized }
  /** Retícula real del documento dibujada sobre una doble página, en puntos tipográficos */
  | {
      type: 'grid'
      label: Localized
      title: Localized
      text: Localized
      media: string
      page: { width: number; height: number; margin: number; columns: number[]; baseline: number; baselineStart: number }
      specs: { label: Localized; value: Localized }[]
    }
  | { type: 'taskflow'; label: Localized; title: Localized; text: Localized; task: Localized; steps: Localized[]; original?: string; originalLabel?: Localized }
  /** Arquitectura de información dibujada en HTML; original opcional para ampliar */
  | {
      type: 'tree'
      label: Localized
      title: Localized
      text: Localized
      branches: { name: Localized; items: { name: Localized; children?: Localized[] }[] }[]
      original?: string
    }
  /** User flow por etapas: pantallas, acciones y decisiones; original opcional para ampliar */
  | {
      type: 'userflow'
      label: Localized
      title: Localized
      text: Localized
      phases: { title: Localized; steps: { kind: 'screen' | 'action' | 'decision'; label: Localized; note?: Localized }[] }[]
      original?: string
    }
  /** Evolución de pantallas: la misma pantalla en cada etapa, con altura común */
  | {
      type: 'evolution'
      label: Localized
      title: Localized
      text: Localized
      stages: Localized[]
      rows: { name: Localized; media: string[] }[]
    }
  /** La misma pantalla en dos etapas, con el problema, la decisión, su porqué y lo que se espera mejorar */
  | {
      type: 'comparison'
      before: string
      after: string
      beforeLabel: Localized
      afterLabel: Localized
      label: Localized
      title: Localized
      problem: Localized
      decision: Localized
      rationale: Localized
      benefit: Localized
    }
  /** Grupo de pantallas de un mismo recorrido, numeradas, con la decisión detrás */
  | {
      type: 'flow'
      label: Localized
      title: Localized
      text: Localized
      screens: { id: string; step: Localized }[]
      decision?: Localized
      dark?: boolean
    }
  /** Resultados reales de una prueba de usabilidad */
  | {
      type: 'testing'
      label: Localized
      title: Localized
      text: Localized
      tasks: { name: Localized; success: number; total: number }[]
      worked: Localized
      failed: Localized
      next: Localized
      aside?: Localized
    }

export interface CaseSection {
  id: string
  nav: Localized
  eyebrow: Localized
  /** Una parte entre asteriscos va en cursiva, p. ej. "El *archivo*". Es opcional (ver TitleText) */
  title: Localized
  intro?: Localized
  /** Sección de cierre: menos aire vertical que un capítulo */
  compact?: boolean
  note?: Localized
  /** night: fondo oscuro con los colores del tema del caso */
  tone?: 'paper' | 'wall' | 'teal' | 'rose' | 'night'
  /** Si ninguna imagen está disponible, la sección no se muestra en producción */
  requiresMedia?: boolean
  blocks: CaseBlock[]
}

export interface CaseStudyData {
  projectId: string
  /** Universo visual propio: recolorea acentos y fondos solo dentro del caso (ver index.css) */
  theme?: 'rodanteros' | 'spark' | 'andes' | 'ocha' | 'fpfix' | 'bloom' | 'crafting' | 'unc' | 'pokedex' | 'oasis' | 'raisse' | 'tickets'
  /** Proyecto secundario: mini caso de pocas secciones, sin índice y con menos aire (ver CaseStudy) */
  compact?: boolean
  /** Carpeta en /public que contiene las imágenes del caso */
  basePath: string
  subtitle: Localized
  disciplines: Localized[]
  role: Localized
  type: Localized
  /** false oculta las etiquetas y la ficha de la portada, cuando el caso tiene su propio bloque de datos */
  heroMeta?: boolean
  /** Suma el botón «Ver sitio» (links.live) también en el encabezado */
  heroLive?: boolean
  /** Id de la imagen de portada. Si el archivo no existe, se usa la imagen actual del proyecto. */
  cover: string
  media: CaseMediaItem[]
  sections: CaseSection[]
  closing: { title: Localized; text: Localized; note?: Localized }
}
