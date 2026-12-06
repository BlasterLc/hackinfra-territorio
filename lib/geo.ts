import { CONFIG } from './config'
import type { Medio, Punto, Trayecto } from './tipos'

export function distanciaMetros(a: Punto, b: Punto): number {
  const r = (g: number) => (g * Math.PI) / 180
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lon - a.lon) / 2) ** 2
  return 2 * 6371000 * Math.asin(Math.sqrt(h))
}

// Estimación: línea recta por factor de calle. No es una ruta calculada.
export function trayecto(o: Punto, d: Punto, medio: Medio): Trayecto {
  const km = (distanciaMetros(o, d) * CONFIG.FACTOR_CALLE) / 1000
  const modo = km * 1000 <= CONFIG.CAMINABLE_M ? 'pie' : medio
  const espera = modo === 'transporte' ? CONFIG.ESPERA_TRANSPORTE_MIN : 0
  return { km, modo, minutos: (km / CONFIG.VELOCIDAD_KMH[modo]) * 60 + espera }
}
