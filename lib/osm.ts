import { enRM, type Candidato } from './lugares'
import type { Punto } from './tipos'

// Calles y lugares de la Región Metropolitana desde OpenStreetMap (Nominatim), para quien no sabe un paradero cerca.
// No se pide ni se guarda el número: se quita antes de consultar y el punto se redondea a unos 100 m.
const VISTA = '-71.7,-32.9,-69.8,-34.3' // izquierda,arriba,derecha,abajo
const CLIENTE = 'donde-puedo-vivir-prototipo/1.0'

export function quitarNumero(q: string): string {
  return q.trim()
    .replace(/\s*(n[°ºo.]*|#)\s*\d{1,5}[a-z]?(?=\s*(,|$))/gi, '')
    .replace(/\s+\d{1,5}[a-z]?(?=\s*(,|$))/gi, '')
    .replace(/\s+,/g, ',').trim()
}

export const redondear = (p: Punto): Punto => ({ lat: Math.round(p.lat * 1000) / 1000, lon: Math.round(p.lon * 1000) / 1000 })

type Item = { name?: string; lat: string; lon: string; address?: Record<string, string> }
const comuna = (a: Record<string, string> = {}) => a.city_district ?? a.municipality ?? a.suburb ?? a.city ?? a.town ?? ''

export async function buscarEnOsm(q: string, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  const consulta = quitarNumero(q).slice(0, 80)
  if (!consulta) return []
  const url = new URL('https://nominatim.openstreetmap.org/search')
  for (const [k, v] of Object.entries({ q: consulta, format: 'jsonv2', limit: '6', addressdetails: '1', countrycodes: 'cl', viewbox: VISTA, bounded: '1', 'accept-language': 'es' })) url.searchParams.set(k, v)
  try {
    const r = await fetcher(url.toString(), { headers: { 'User-Agent': CLIENTE, Accept: 'application/json' } })
    if (!r.ok) return []
    const lista = (await r.json()) as unknown
    if (!Array.isArray(lista)) return []
    const vistos = new Set<string>()
    const salida: Candidato[] = []
    for (const it of lista as Item[]) {
      const punto = redondear({ lat: Number(it.lat), lon: Number(it.lon) })
      if (!Number.isFinite(punto.lat) || !Number.isFinite(punto.lon) || !enRM(punto)) continue
      const base = it.name || it.address?.road
      if (!base) continue
      const nombre = [base, comuna(it.address)].filter(Boolean).join(', ')
      if (vistos.has(nombre)) continue
      vistos.add(nombre)
      salida.push({ nombre, punto })
    }
    return salida.slice(0, 4)
  } catch {
    return []
  }
}

const plano = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Paraderos y estaciones de Red primero (son los más precisos); después calles y lugares de OpenStreetMap.
export function combinarCandidatos(red: Candidato[], osm: Candidato[]): Candidato[] {
  const vistos = new Set<string>()
  return [...red, ...osm].filter(c => (vistos.has(plano(c.nombre)) ? false : (vistos.add(plano(c.nombre)), true))).slice(0, 5)
}
