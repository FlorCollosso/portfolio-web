import { useSyncExternalStore } from 'react'

// Consentimiento y carga de Google Tag Manager.
// 1. Al abrir el sitio se declara todo denegado (Consent Mode v2).
// 2. GTM se carga recién cuando la persona acepta: antes no sale ningún pedido a Google.
// 3. Si después cambia de idea, se borran las cookies de Analytics y se recarga la página sin GTM.

const GTM_ID = 'GTM-5R4TNTMH'
const STORAGE_KEY = 'fc-analytics-consent'

export type ConsentChoice = 'granted' | 'denied'

interface ConsentState {
  /** null: todavía no eligió */
  choice: ConsentChoice | null
  /** El aviso se reabrió desde el pie de página */
  reopened: boolean
}

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

function readChoice(): ConsentChoice | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'granted' || saved === 'denied' ? saved : null
  } catch {
    return null
  }
}

let state: ConsentState = { choice: readChoice(), reopened: false }
let started = false
const listeners = new Set<() => void>()

function setState(next: ConsentState) {
  state = next
  listeners.forEach((l) => l())
}

/** Suma un mensaje a la cola que lee GTM */
export function pushToDataLayer(message: unknown) {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(message)
}

// Consent Mode solo reconoce el objeto `arguments` (no un array), igual que en el código oficial de gtag
function gtag(..._args: unknown[]) {
  // oxlint-disable-next-line prefer-rest-params
  pushToDataLayer(arguments)
}

/** Código oficial de GTM, pasado a TypeScript */
function loadGtm() {
  pushToDataLayer({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.append(script)
}

function grant() {
  // Solo analítica: el sitio no usa publicidad, así que ad_* queda siempre denegado
  gtag('consent', 'update', { analytics_storage: 'granted' })
  loadGtm()
}

/** Se llama una sola vez, antes de montar React */
export function startAnalytics() {
  if (started) return
  started = true
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  })
  if (state.choice === 'granted') grant()
}

/** Borra _ga y _ga_XXXX en el dominio actual y en los superiores, donde las guarda Analytics */
function deleteAnalyticsCookies() {
  const parts = location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=${parts.slice(i).join('.')}`)]
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!/^_ga(_|$)/.test(name)) continue
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
}

export function chooseConsent(choice: ConsentChoice) {
  const previous = state.choice
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // sin almacenamiento: vale solo para esta visita
  }
  setState({ choice, reopened: false })
  if (choice === previous) return
  if (choice === 'granted') grant()
  else if (previous === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'denied' })
    deleteAnalyticsCookies()
    // GTM no se puede descargar de la página: recargar es la única forma de que no mida nada más
    location.reload()
  }
}

export const hasConsent = () => state.choice === 'granted'

export const openConsent = () => setState({ ...state, reopened: true })

export const closeConsent = () => setState({ ...state, reopened: false })

export function useConsent() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}
