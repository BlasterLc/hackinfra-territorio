import { interpretarDireccion, plano } from './direcciones'
import { enRM, type Candidato } from './lugares'
import type { Punto } from './tipos'

// Calles y lugares de la Región Metropolitana desde OpenStreetMap (Nominatim), para quien no sabe un paradero cerca.
// No se pide ni se guarda el número: se quita antes de consultar y el punto se redondea a unos 100 m.
// La dirección se interpreta como se dicta (con «número», con «calle», con esquina) y la comuna dicha se respeta.
const VISTA = '-71.7,-32.9,-69.8,-34.3' // izquierda,arriba,derecha,abajo
const CLIENTE = 'donde-puedo-vivir-prototipo/1.0'

export const redondear = (p: Punto): Punto => ({ lat: Math.round(p.lat * 1000) / 1000, lon: Math.round(p.lon * 1000) / 1000 })

type Item = { name?: string; lat: string; lon: string; address?: Record<string, string> }
const CAMPOS_COMUNA = ['city_district', 'municipality', 'suburb', 'city', 'town', 'village']
// El rectángulo de la RM incluye parte de la costa: la región del resultado decide, y la comuna dicha, si hay.
const deLaComuna = (a: Record<string, string> = {}, comuna: string | null) => !comuna || CAMPOS_COMUNA.some(c => a[c] && plano(a[c]) === plano(comuna))
const deLaRM = (a: Record<string, string> = {}) => !a.state || plano(a.state).includes('metropolitana')
const comuna_ = (a: Record<string, string> = {}) => a.city_district ?? a.municipality ?? a.suburb ?? a.city ?? a.town ?? ''

async function consultar(consulta: string, comuna: string | null, fetcher: typeof fetch): Promise<Candidato[]> {
  const url = new URL('https://nominatim.openstreetmap.org/search')
  for (const [k, v] of Object.entries({ q: consulta, format: 'jsonv2', limit: '6', addressdetails: '1', countrycodes: 'cl', viewbox: VISTA, bounded: '1', 'accept-language': 'es' })) url.searchParams.set(k, v)
  try {
    const r = await fetcher(url.toString(), { headers: { 'User-Agent': CLIENTE, Accept: 'application/json' } })
    if (!r.ok) return []
    const lista = (await r.json()) as unknown
    if (!Array.isArray(lista)) return []
    const salida: Candidato[] = []
    for (const it of lista as Item[]) {
      const punto = redondear({ lat: Number(it.lat), lon: Number(it.lon) })
      if (!Number.isFinite(punto.lat) || !Number.isFinite(punto.lon) || !enRM(punto) || !deLaRM(it.address) || !deLaComuna(it.address, comuna)) continue
      const base = it.name || it.address?.road
      if (!base) continue
      salida.push({ nombre: [base, comuna_(it.address)].filter(Boolean).join(', '), punto })
    }
    return salida
  } catch {
    return []
  }
}

export async function buscarEnOsm(q: string, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  const { calles, comuna } = interpretarDireccion(q)
  if (!calles.length) return []
  const grupos = await Promise.all(calles.map(c => consultar((comuna ? `${c}, ${comuna}` : c).slice(0, 80), comuna, fetcher)))
  const vistos = new Set<string>()
  return grupos.flat().filter(c => (vistos.has(c.nombre) ? false : (vistos.add(c.nombre), true))).slice(0, 4)
}


// Paraderos y estaciones de Red primero (son los más precisos); después calles y lugares de OpenStreetMap.
export function combinarCandidatos(red: Candidato[], osm: Candidato[]): Candidato[] {
  const vistos = new Set<string>()
  return [...red, ...osm].filter(c => (vistos.has(plano(c.nombre)) ? false : (vistos.add(plano(c.nombre)), true))).slice(0, 5)
}
