import { distanciaMetros } from './geo'
import type { Colegio, Establecimiento, Punto } from './tipos'
export type Vista = '2d' | '3d'
export const ESTILO_MAPA = 'https://tiles.openfreemap.org/styles/liberty'
export const CENTRO_RM = { lat: -33.47, lon: -70.67 }

// `cerca`: la vista 2D está sobre un proyecto y no sobre toda la región.
export function camara(vista: Vista, cerca = false): { pitch: number; bearing: number; zoom: number } {
  return vista === '3d' ? { pitch: 60, bearing: -20, zoom: 15.6 } : { pitch: 0, bearing: 0, zoom: cerca ? 15 : 10 }
}

const METROS_POR_GRADO = 111_195

export type Forma = { tipo: 'edificio' | 'casita'; punto: Punto }

// Medidas en metros de las formas esquemáticas (NO son el edificio real ni su altura): cuerpo, y una losa/techo de otro tono encima.
const FORMAS = {
  edificio: { ancho: 30, fondo: 16, alto: 30, losa: 2, colores: ['#3d4f6b', '#0f1b2d'] },
  casita: { ancho: 10, fondo: 8, alto: 4, losa: 2.5, colores: ['#6f829f', '#0f1b2d'] },
} as const

function rectangulo({ lat, lon }: Punto, ancho: number, fondo: number): number[][] {
  const dx = ancho / 2 / (METROS_POR_GRADO * Math.cos((lat * Math.PI) / 180)), dy = fondo / 2 / METROS_POR_GRADO
  return [[lon - dx, lat - dy], [lon + dx, lat - dy], [lon + dx, lat + dy], [lon - dx, lat + dy], [lon - dx, lat - dy]]
}

// Cada forma son dos prismas (cuerpo y techo) para fill-extrusion; la altura y el color van en las propiedades.
export function formas(lista: Forma[]) {
  const features = lista.flatMap(({ tipo, punto }) => {
    const f = FORMAS[tipo]
    const prisma = (ancho: number, fondo: number, base: number, alto: number, color: string) =>
      ({ type: 'Feature' as const, properties: { tipo, base, alto, color }, geometry: { type: 'Polygon' as const, coordinates: [rectangulo(punto, ancho, fondo)] } })
    const sobresale = tipo === 'casita' ? 2 : 1
    return [prisma(f.ancho, f.fondo, 0, f.alto, f.colores[0]), prisma(f.ancho + sobresale, f.fondo + sobresale, f.alto, f.alto + f.losa, f.colores[1])]
  })
  return { type: 'FeatureCollection' as const, features }
}

export function limites(puntos: { lat: number; lon: number }[]): [[number, number], [number, number]] | null {
  if (!puntos.length) return null
  const lons = puntos.map(p => p.lon), lats = puntos.map(p => p.lat)
  return [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]]
}

// Color del punto según si el proyecto baja o sube el tiempo de viaje de la familia; sin estimación, neutro.
export const tonoDe = (c?: { mejora: boolean } | null): 'mejora' | 'peor' | 'neutro' => (c ? (c.mejora ? 'mejora' : 'peor') : 'neutro')

export type PuntoCercano = { id: string; punto: Punto; etiqueta: string; detalle: string; tipo: 'salud' | 'colegio'; metros: number }

// Salud a 2 km y colegios de enseñanza regular a 1 km del proyecto, en línea recta (no es el camino a pie).
export function cercanos(p: Punto, datos: { salud: Establecimiento[]; colegios: Colegio[] }): PuntoCercano[] {
  const salud = datos.salud.map(s => ({ s, metros: Math.round(distanciaMetros(p, s.punto)) })).filter(x => x.metros <= 2000)
    .map(({ s, metros }): PuntoCercano => ({ id: `salud-${s.nombre}`, punto: s.punto, etiqueta: s.nombre, tipo: 'salud', metros, detalle: `${s.tipo} · ${s.publico ? 'público' : 'privado'} · a ${metros} m` }))
  const colegios = datos.colegios.filter(c => c.regular !== false).map(c => ({ c, metros: Math.round(distanciaMetros(p, c.punto)) })).filter(x => x.metros <= 1000)
    .map(({ c, metros }): PuntoCercano => ({ id: `colegio-${c.nombre}`, punto: c.punto, etiqueta: c.nombre, tipo: 'colegio', metros, detalle: `${c.gratuito ? 'Colegio gratuito' : 'Colegio'} · a ${metros} m` }))
  return [...salud.sort((a, b) => a.metros - b.metros).slice(0, 8), ...colegios.sort((a, b) => a.metros - b.metros).slice(0, 12)]
}
