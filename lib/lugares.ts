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

const plano = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Los andenes vienen como «Estación Dirección X»: si solo coincide X, el lugar queda en otra parte.
function soloEnDireccion(nombre: string, query: string): boolean {
  const [base, ...resto] = plano(nombre).split(' direccion ')
  const q = plano(query)
  return !base.includes(q) && resto.join(' ').includes(q)
}

// Los lugares salen de paraderos y estaciones de Red: la familia confirma en el mapa.
export async function buscarLugares(q: string, llave: string | undefined, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  const query = limpiarConsulta(q).slice(0, 80)
  if (!query) return []
  // Se pregunta aparte por estaciones: entre los paraderos quedan sepultadas por las calles homónimas.
  const [estaciones, paradas] = await Promise.all([
    buscarParadas({ query, per_page: 3, kind: 'station' }, llave, fetcher),
    buscarParadas({ query, per_page: 12 }, llave, fetcher),
  ])
  const vistos = new Map<string, Candidato>()
  for (const s of [...(estaciones ?? []), ...(paradas ?? [])]) {
    const punto = { lat: s.latitude, lon: s.longitude }
    if (!enRM(punto) || soloEnDireccion(s.name, query)) continue
    // Los andenes de una estación se muestran una sola vez.
    const base = s.name.split(' Dirección ')[0]
    const nombre = s.kind === 'station' && s.systems?.includes('metro') ? `Metro ${base}` : base
    if (!vistos.has(plano(base))) vistos.set(plano(base), { nombre, punto })
  }
  return [...vistos.values()].slice(0, 3)
}
