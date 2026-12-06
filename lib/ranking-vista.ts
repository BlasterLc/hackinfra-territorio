// Textos de la lista ordenada. El puesto se fija sobre todos los proyectos; el filtro de comuna no lo cambia.
import { pesos } from './formato'
import type { Criterio, Puesto } from './orden'
import type { Escenario, Proyecto } from './tipos'

export type FilaRanking = { proyecto: Proyecto; puesto: number | null; detalle: string; cambio: { texto: string; mejora: boolean } | null }

function cambio(p: Puesto, hoy: Escenario, criterio: Criterio): FilaRanking['cambio'] {
  const d = criterio === 'horas' ? p.diferencia?.horas ?? null
    : hoy.costoMoverseMes === null || p.escenario.costoMoverseMes === null ? null : p.escenario.costoMoverseMes - hoy.costoMoverseMes
  if (d === null || d === 0) return null
  const cuanto = criterio === 'horas' ? `${Math.abs(d)} h` : pesos(Math.abs(d))
  return { texto: `${cuanto} ${d > 0 ? 'más' : 'menos'} al ${criterio === 'horas' ? 'año' : 'mes'} que hoy`, mejora: d < 0 }
}

function detalle(e: Escenario, criterio: Criterio): string {
  const v = criterio === 'horas' ? e.horasMes : e.costoMoverseMes
  if (v === null) return 'Sin dato'
  return criterio === 'horas' ? `${Math.round(v)} h al mes viajando` : `${pesos(v)} al mes en moverse`
}

export function filasRanking(orden: { puestos: Puesto[]; sinDato: Puesto[] }, hoy: Escenario, criterio: Criterio, comuna: string) {
  const fila = (p: Puesto, puesto: number | null): FilaRanking =>
    ({ proyecto: p.proyecto, puesto, detalle: detalle(p.escenario, criterio), cambio: puesto === null ? null : cambio(p, hoy, criterio) })
  const enComuna = (f: FilaRanking) => !comuna || f.proyecto.comuna === comuna
  return {
    puestos: orden.puestos.map((p, n) => fila(p, n + 1)).filter(enComuna),
    sinDato: orden.sinDato.map(p => fila(p, null)).filter(enComuna),
  }
}

// Una línea para encabezar la lista cuando se ordena por tiempo: nombra el primero, sin decir que «conviene».
export function mejorOpcion(puestos: FilaRanking[]): string | null {
  const primero = puestos.find(f => f.proyecto.programa !== 'DS49')  // un proyecto de comité no se recomienda como «el que más baja»
  if (!primero?.cambio?.mejora) return null
  return `Según tu ficha, ${primero.proyecto.nombre} es el que más baja el tiempo de viaje: ${primero.cambio.texto} (estimado).`
}
