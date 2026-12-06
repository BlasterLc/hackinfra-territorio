export type Vista = '2d' | '3d'
export const ESTILO_MAPA = 'https://tiles.openfreemap.org/styles/liberty'
export const CENTRO_RM = { lat: -33.47, lon: -70.67 }

export function camara(vista: Vista): { pitch: number; bearing: number; zoom: number } {
  return vista === '3d' ? { pitch: 60, bearing: -20, zoom: 15.6 } : { pitch: 0, bearing: 0, zoom: 10 }
}

export function limites(puntos: { lat: number; lon: number }[]): [[number, number], [number, number]] | null {
  if (!puntos.length) return null
  const lons = puntos.map(p => p.lon), lats = puntos.map(p => p.lat)
  return [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]]
}
