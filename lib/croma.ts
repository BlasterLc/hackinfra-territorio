import type { Entorno, Punto } from './tipos'

export type Parada = { name: string; distance_m?: number; route_codes?: string[]; latitude: number; longitude: number; kind?: string; systems?: string[] }

// Devuelve null si no hay llave o Croma falla: la app sigue sin ese dato.
export async function buscarParadas(cuerpo: Record<string, unknown>, llave: string | undefined, fetcher: typeof fetch = fetch): Promise<Parada[] | null> {
  if (!llave) return null
  try {
    const r = await fetcher('https://api.croma.run/cl/red-movilidad/stops-search/v1', {
      method: 'POST', headers: { Authorization: `Bearer ${llave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(8000),
    })
    if (!r.ok) { console.warn('[degradado] croma', r.status); return null }
    const stops = ((await r.json()) as { data?: { stops?: Parada[] } }).data?.stops
    return Array.isArray(stops) ? stops : null
  } catch (e) {
    console.warn('[degradado] croma', String(e))
    return null
  }
}

// Croma no acepta puntos más al poniente: ahí no llega la red Red.
const LON_MINIMA_RED = -71.2

export async function paraderosCerca(p: Punto, llave: string | undefined, fetcher: typeof fetch = fetch): Promise<Pick<Entorno, 'paradero' | 'metro' | 'fueraDeRed'>> {
  if (p.lon < LON_MINIMA_RED) return { paradero: null, metro: null, fueraDeRed: true }
  const cerca = (kind: 'stop' | 'station', radius_m: number) =>
    buscarParadas({ latitude: p.lat, longitude: p.lon, radius_m, per_page: 1, kind }, llave, fetcher)
  const [paradas, estaciones] = await Promise.all([cerca('stop', 800), cerca('station', 3000)])
  const paradero = paradas?.[0], metro = estaciones?.[0]
  return {
    ...(paradas && !paradero && !metro ? { fueraDeRed: true } : {}),
    paradero: paradero ? { nombre: paradero.name, metros: Math.round(paradero.distance_m ?? 0), recorridos: paradero.route_codes ?? [] } : null,
    metro: metro ? { nombre: metro.name, metros: Math.round(metro.distance_m ?? 0) } : null,
  }
}
