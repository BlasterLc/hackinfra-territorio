import { distanciaMetros } from './geo'
import type { RedCruda } from './red'

// Líneas de Metro de Santiago, con el color con que las conoce la gente.
const COLORES: Record<string, string> = {
  L1: '#e3202a', L2: '#f5a000', L3: '#7a4a2a', L4: '#1f3a93', L4A: '#4b9fe1', L5: '#2e9a4f', L6: '#9b4fa0',
}
const CELDA = 0.0012 // ≈ 110 m: los dos andenes de una estación caen en la misma celda o en la vecina.

export type LineaMetro = { id: string; color: string; segmentos: [number, number][][] } // cada segmento: dos puntos [lon, lat]
export type EstacionMetro = { linea: string; color: string; lat: number; lon: number }

// Trazado y estaciones salen de la red de DTPM que ya usa la app para los tiempos: no es un dato aparte.
// Algunos servicios son expresos y se saltan estaciones, así que el trazado une cada estación con su vecina
// en vez de seguir un solo servicio; es una línea recta entre estaciones, no el trazado real del túnel.
export function metroDe(cruda: RedCruda): { lineas: LineaMetro[]; estaciones: EstacionMetro[] } {
  const lineas: LineaMetro[] = []
  const estaciones: EstacionMetro[] = []
  const ids = [...new Set(cruda.p.filter(([id, metro]) => metro && COLORES[id]).map(([id]) => id))]
  for (const id of ids) {
    const propias: { lat: number; lon: number }[] = []
    const celdas = new Map<string, number>()
    const estacionDe = (s: number): number => {
      const [lat, lon] = cruda.s[s]
      const i = Math.round(lat / CELDA), j = Math.round(lon / CELDA)
      for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) {
        const hallada = celdas.get(`${i + a},${j + b}`)
        if (hallada !== undefined) return hallada
      }
      celdas.set(`${i},${j}`, propias.length)
      propias.push({ lat, lon })
      return propias.length - 1
    }
    const aristas = new Map<string, [number, number]>()
    for (const [pid, metro, , ss] of cruda.p) {
      if (!metro || pid !== id) continue
      const e = ss.map(estacionDe)
      for (let k = 1; k < e.length; k++) if (e[k - 1] !== e[k]) aristas.set(`${Math.min(e[k - 1], e[k])}-${Math.max(e[k - 1], e[k])}`, [Math.min(e[k - 1], e[k]), Math.max(e[k - 1], e[k])])
    }
    // Una línea de Metro no tiene ciclos: se recorren los tramos del más corto al más largo y se descarta el que
    // ya queda unido por otros más cortos (un tramo expreso A–C sobre A–B–C). Queda cada estación unida a su vecina.
    const raiz = propias.map((_, i) => i)
    const buscar = (x: number): number => (raiz[x] === x ? x : (raiz[x] = buscar(raiz[x])))
    const segmentos = [...aristas.values()]
      .sort((x, y) => distanciaMetros(propias[x[0]], propias[x[1]]) - distanciaMetros(propias[y[0]], propias[y[1]]))
      .filter(([a, b]) => { const ra = buscar(a), rb = buscar(b); if (ra === rb) return false; raiz[ra] = rb; return true })
      .map(([a, b]): [number, number][] => [[propias[a].lon, propias[a].lat], [propias[b].lon, propias[b].lat]])
    lineas.push({ id, color: COLORES[id], segmentos })
    propias.forEach(p => estaciones.push({ linea: id, color: COLORES[id], ...p }))
  }
  return { lineas, estaciones }
}

// Puntos para una capa de MapLibre; `propiedades` viaja con cada punto.
export function capaPuntos<T extends { lat: number; lon: number }>(puntos: T[]) {
  return {
    type: 'FeatureCollection' as const,
    features: puntos.map(({ lat, lon, ...propiedades }) => ({
      type: 'Feature' as const, properties: propiedades, geometry: { type: 'Point' as const, coordinates: [lon, lat] as [number, number] },
    })),
  }
}
