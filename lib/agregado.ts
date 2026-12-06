// Simulación agregada: no mide personas reales. Cruza familias ficticias con orígenes aproximados y
// proyectos DS19 para ver dónde, en promedio, un subsidio ahorra más tiempo de viaje.
import { diferenciaAnual, escenario } from './calculos'
import type { Datos } from './comparar'
import { FICHA_VACIA } from './ejemplo'
import type { Ficha, Proyecto, Punto } from './tipos'

export type FamiliaTipo = { id: string; nombre: string; descripcion: string; ficha: (origen: Punto, nombre: string) => Ficha }
export type Celda = { origen: string; proyecto: string; horasAnio: number }   // negativo = viaja menos
export type FilaProyecto = { id: string; nombre: string; comuna: string; viviendas: number; medianaHoras: number; pctAhorra: number; n: number }
export type Agregado = {
  generado: string; origenes: number; sinDato: number; familias: { id: string; nombre: string; descripcion: string }[]
  global: { pares: number; pctAhorra: number; medianaHoras: number }; proyectos: FilaProyecto[]
}

const trabajo = (destino: Punto, nombre: string) => (origen: Punto, nombreOrigen: string): Ficha => ({
  ...FICHA_VACIA, hogar: origen, hogarNombre: nombreOrigen,
  integrantes: [{ id: 'adulto-1', etiqueta: 'Adulto 1', rol: 'trabajo', destino, destinoNombre: nombre, diasSemana: 5, medio: 'transporte',
    horaEntrada: '08:30', horaSalida: '18:00', puedeCambiarColegio: false }],
})

export const FAMILIAS_TIPO: FamiliaTipo[] = [
  { id: 'centro', nombre: 'Trabaja en Santiago centro', descripcion: 'Un adulto, cinco días a la semana, en transporte público.', ficha: trabajo({ lat: -33.443, lon: -70.654 }, 'Santiago centro') },
  { id: 'oriente', nombre: 'Trabaja en Providencia', descripcion: 'Un adulto, cinco días a la semana, en transporte público.', ficha: trabajo({ lat: -33.4222, lon: -70.6074 }, 'Providencia') },
]

export function mediana(xs: number[]): number | null {
  if (!xs.length) return null
  const s = [...xs].sort((a, b) => a - b), m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

// Sin datos por comuna, el origen es la posición media de los proyectos de esa comuna: es una aproximación.
export function origenesPorComuna(proyectos: Proyecto[]): { comuna: string; punto: Punto }[] {
  const por = new Map<string, Punto[]>()
  for (const p of proyectos) por.set(p.comuna, [...(por.get(p.comuna) ?? []), p.punto])
  return [...por].map(([comuna, ps]) => ({ comuna, punto: { lat: ps.reduce((a, x) => a + x.lat, 0) / ps.length, lon: ps.reduce((a, x) => a + x.lon, 0) / ps.length } }))
}

const pct = (parte: number, total: number) => Math.round((100 * parte) / total)

export function resumir(celdas: Celda[], proyectos: Proyecto[]): Pick<Agregado, 'global' | 'proyectos'> {
  const filas = proyectos.flatMap(p => {
    const hs = celdas.filter(c => c.proyecto === p.id).map(c => c.horasAnio)
    const m = mediana(hs)
    return m === null ? [] : [{ id: p.id, nombre: p.nombre, comuna: p.comuna, viviendas: p.viviendas, medianaHoras: m, pctAhorra: pct(hs.filter(h => h < 0).length, hs.length), n: hs.length }]
  }).sort((a, b) => a.medianaHoras - b.medianaHoras)
  const todas = celdas.map(c => c.horasAnio)
  return { global: { pares: todas.length, pctAhorra: pct(todas.filter(h => h < 0).length, todas.length), medianaHoras: mediana(todas) ?? 0 }, proyectos: filas }
}

// Para cada familia, origen y proyecto DS19 de otra comuna: horas al año de allá frente a hoy (sin cambio de colegio, no hay estudiantes).
export function simular(datos: Datos, proyectos: Proyecto[], origenes: { comuna: string; punto: Punto }[], familias: FamiliaTipo[] = FAMILIAS_TIPO): Celda[] {
  const celdas: Celda[] = []
  for (const f of familias) for (const o of origenes) {
    const ficha = f.ficha(o.punto, o.comuna)
    const hoy = escenario(ficha, { id: 'hoy', entorno: null }, datos.precios, datos.red)
    for (const p of proyectos) {
      if (p.comuna === o.comuna) continue
      const h = diferenciaAnual(hoy, escenario(ficha, p, datos.precios, datos.red))?.horas
      if (typeof h === 'number') celdas.push({ origen: `${f.id}:${o.comuna}`, proyecto: p.id, horasAnio: h })
    }
  }
  return celdas
}

// El hallazgo en una frase: qué parte de las combinaciones ahorra y cuánto separa al mejor del peor proyecto.
export function titularAgregado(g: Agregado['global'], proyectos: FilaProyecto[]): string {
  const hs = proyectos.map(p => p.medianaHoras)
  const rango = Math.round(Math.max(...hs) - Math.min(...hs))
  return `En ${g.pctAhorra} % de las combinaciones entre una familia tipo y un proyecto, el viaje baja. Entre el mejor y el peor proyecto hay ${rango} horas al año de diferencia: elegir bien importa.`
}
