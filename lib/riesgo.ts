import type { Punto } from './tipos'

const BASE = 'https://geoide.minvu.cl/server/rest/services/IPT/IPT_AREA_RIESGO/MapServer'
// Capa 0: plan regulador comunal. Capa 2: plan regulador intercomunal.
const CAPAS = [0, 2]

// [] = sin zona marcada (no significa sin riesgo). null = no se pudo consultar.
export async function riesgoEn(p: Punto, fetcher: typeof fetch = fetch): Promise<string[] | null> {
  try {
    const listas = await Promise.all(CAPAS.map(async capa => {
      const q = new URLSearchParams({ geometry: `${p.lon},${p.lat}`, geometryType: 'esriGeometryPoint', inSR: '4326',
        spatialRel: 'esriSpatialRelIntersects', outFields: 'CAT', returnGeometry: 'false', f: 'json' })
      const r = await fetcher(`${BASE}/${capa}/query?${q}`, { signal: AbortSignal.timeout(8000) })
      const d = (await r.json()) as { features?: { attributes: { CAT: string | null } }[] }
      if (!r.ok || !d.features) throw new Error('sin respuesta')
      return d.features.map(f => f.attributes.CAT?.trim() ?? '')
    }))
    return [...new Set(listas.flat().filter(Boolean))]
  } catch {
    return null
  }
}
