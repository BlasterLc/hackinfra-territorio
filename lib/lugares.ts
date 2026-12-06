import { buscarParadas } from './croma'
import type { Punto } from './tipos'

export type Candidato = { nombre: string; punto: Punto }

export const enRM = (p: Punto): boolean => p.lat >= -34.3 && p.lat <= -32.9 && p.lon >= -71.7 && p.lon <= -69.8

export function limpiarConsulta(q: string): string {
  return q.trim()
    .replace(/^(cerca|al lado)\s+(de\s+la|de\s+los|del|de)\s+/i, '')
    .replace(/^(por|en)\s+/i, '')
    .replace(/^(el\s+|la\s+)?(metro|estaci[oó]n(\s+(de|del)\s+metro)?)\s+/i, '')
    .trim()
}

// Los lugares salen de paraderos y estaciones de Red: la familia confirma en el mapa.
export async function buscarLugares(q: string, llave: string | undefined, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  const query = limpiarConsulta(q).slice(0, 80)
  if (!query) return []
  const stops = (await buscarParadas({ query, per_page: 12 }, llave, fetcher)) ?? []
  const vistos = new Map<string, Candidato>()
  for (const s of stops) {
    const punto = { lat: s.latitude, lon: s.longitude }
    // Los andenes vienen como «Estación Dirección X»: se muestra una sola vez.
    const nombre = s.name.split(' Dirección ')[0]
    if (enRM(punto) && !vistos.has(nombre)) vistos.set(nombre, { nombre, punto })
  }
  return [...vistos.values()].slice(0, 3)
}
