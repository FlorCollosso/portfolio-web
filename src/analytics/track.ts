import type { Lang } from '../i18n/useI18n'
import type { SocialId } from '../types/portfolio'
import { hasConsent, pushToDataLayer } from './consent'

// Eventos propios del portfolio. Para sumar uno: agregalo acá, llamá a track() desde la acción
// de la persona (nunca desde un efecto ni un render) y sumalo en GTM (ver README).
// Solo ids y opciones fijas: nada escrito por la persona ni que la identifique.

export interface AnalyticsEvents {
  project_open: { project_id: string; click_location: 'library' | 'projects' }
  /** Enlaces del cierre de un caso: sitio, código, prototipo o presentación original */
  project_external_click: { project_id: string; link_type: 'live' | 'code' | 'prototype' | 'case_study' | 'model' }
  cv_download: { cv_language: Lang; click_location: 'hero' | 'library' | 'contact' }
  contact_click: { contact_method: SocialId; contact_action: 'open' | 'copy'; click_location: 'contact' | 'footer' }
  /** Los proyectos y el CV de la escena no van acá: ya tienen su propio evento */
  library_interaction: { library_object: 'cat' | 'console' | 'lamp' | 'pet_photo' | 'secret_note' | 'yarn' }
  game_start: { game_start_type: 'new' | 'restart' }
  language_change: { previous_language: Lang; new_language: Lang }
}

type ParamName = { [E in keyof AnalyticsEvents]: keyof AnalyticsEvents[E] }[keyof AnalyticsEvents]

// GTM recuerda los valores de los eventos anteriores: cada envío limpia los parámetros que no usa,
// para que, por ejemplo, un game_start no salga con el project_id de antes.
const EMPTY: Record<ParamName, undefined> = {
  project_id: undefined,
  click_location: undefined,
  link_type: undefined,
  cv_language: undefined,
  contact_method: undefined,
  contact_action: undefined,
  library_object: undefined,
  game_start_type: undefined,
  previous_language: undefined,
  new_language: undefined,
}

/** Envía un evento a dataLayer. Sin consentimiento no hace nada (tampoco lo guarda para después). */
export function track<E extends keyof AnalyticsEvents>(event: E, params: AnalyticsEvents[E]) {
  if (!hasConsent()) return
  pushToDataLayer({ ...EMPTY, ...params, event })
}
