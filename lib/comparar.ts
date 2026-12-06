// Punto de entrada de la vista de comparación.
import { diferenciaAnual, escenario } from './calculos'
import { fraseAnual } from './formato'
import { resumenPlantilla } from './resumen'
import type { Colegio, Entorno, Escenario, Establecimiento, Ficha, Precios, Proyecto } from './tipos'

export type Fuente = { nombre: string; url: string; consultado: string; nota?: string }
export type Datos = { proyectos: Proyecto[]; precios: Precios; salud: Establecimiento[]; colegios: Colegio[]; fuentes?: Record<string, Fuente> }
export type Opcion = { proyecto: Proyecto; escenario: Escenario; diferencia: ReturnType<typeof diferenciaAnual>; frase: string; plantilla: string }

export function comparar(ficha: Ficha, seleccion: string[], datos: Datos, entornoHoy: Entorno | null): { hoy: Escenario; opciones: Opcion[] } {
  const hoy = escenario(ficha, { id: 'hoy', entorno: entornoHoy }, datos.precios)
  const opciones = seleccion.flatMap(id => {
    const proyecto = datos.proyectos.find(p => p.id === id)
    if (!proyecto) return []
    const e = escenario(ficha, proyecto, datos.precios)
    const diferencia = diferenciaAnual(hoy, e)
    return [{ proyecto, escenario: e, diferencia, frase: fraseAnual(diferencia), plantilla: resumenPlantilla(hoy, e) }]
  })
  return { hoy, opciones }
}
