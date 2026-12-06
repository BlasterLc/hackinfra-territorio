export type Vista = '2d' | '3d'
export const ESTILO_MAPA = 'https://tiles.openfreemap.org/styles/liberty'
export const CENTRO_RM = { lat: -33.47, lon: -70.67 }

// `cerca`: la vista 2D está sobre un proyecto y no sobre toda la región.
export function camara(vista: Vista, cerca = false): { pitch: number; bearing: number; zoom: number } {
  return vista === '3d' ? { pitch: 60, bearing: -20, zoom: 15.6 } : { pitch: 0, bearing: 0, zoom: cerca ? 15 : 10 }
}

const METROS_POR_GRADO = 111_195

// Marca la ubicación del proyecto; no representa el edificio futuro.
export function pilar({ lat, lon }: { lat: number; lon: number }, radio = 15) {
  const anillo = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * 2 * Math.PI
    return [lon + (radio * Math.cos(a)) / (METROS_POR_GRADO * Math.cos((lat * Math.PI) / 180)), lat + (radio * Math.sin(a)) / METROS_POR_GRADO]
  })
  return { type: 'Feature' as const, properties: {}, geometry: { type: 'Polygon' as const, coordinates: [[...anillo, anillo[0]]] } }
}

export function limites(puntos: { lat: number; lon: number }[]): [[number, number], [number, number]] | null {
  if (!puntos.length) return null
  const lons = puntos.map(p => p.lon), lats = puntos.map(p => p.lat)
  return [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]]
}
