// Consentimientos de la persona, guardados solo en su navegador. Cada uno va aparte y parte sin aceptar.
import { FICHA_VACIA, esFamiliaEjemplo } from './ejemplo'
import type { Ficha } from './tipos'

// Si el texto cambia, se sube la versión y todos los consentimientos se piden de nuevo.
export const VERSION_TEXTO = 4
export type Cual = 'postulacion' | 'qr' | 'voz' | 'dictado'
export type Consentimiento = { v: number } & Record<Cual, string | null>
export const SIN_CONSENTIMIENTO: Consentimiento = { v: VERSION_TEXTO, postulacion: null, qr: null, voz: null, dictado: null }

export function cargarConsentimiento(texto: string | null): Consentimiento {
  try {
    const c = JSON.parse(texto ?? 'null') as Partial<Consentimiento> | null
    const fecha = (x: unknown) => (typeof x === 'string' ? x : null)
    if (c && c.v === VERSION_TEXTO) return { v: VERSION_TEXTO, postulacion: fecha(c.postulacion), qr: fecha(c.qr), voz: fecha(c.voz), dictado: fecha(c.dictado) }
  } catch { /* lo guardado no es legible */ }
  return SIN_CONSENTIMIENTO
}

export const aceptar = (c: Consentimiento, cual: Cual, ahora: Date): Consentimiento => ({ ...c, v: VERSION_TEXTO, [cual]: ahora.toISOString() })
export const retirar = (c: Consentimiento, cual: Cual): Consentimiento => ({ ...c, [cual]: null })

// Sin consentimiento los datos de postulación guardados no se usan para nada.
export const conConsentimiento = (f: Ficha, c: Consentimiento): Ficha => (c.postulacion || esFamiliaEjemplo(f) ? f : { ...f, postulacion: FICHA_VACIA.postulacion })
