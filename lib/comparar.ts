// Punto de entrada de la vista de comparación.
import { diferenciaAnual, escenario, sinCambioDeColegio } from './calculos'
import { fraseAnual } from './formato'
import type { Red } from './red'
import { resumenPlantilla } from './resumen'
import type { Colegio, Entorno, Escenario, Establecimiento, Ficha, Precios, Proyecto } from './tipos'

export type Fuente = { nombre: string; url: string; consultado: string; nota?: string }
export type Datos = { proyectos: Proyecto[]; precios: Precios; salud: Establecimiento[]; colegios: Colegio[]; fuentes?: Record<string, Fuente>; red?: Red }
// Supuesto aparte: si quien puede cambiar de colegio se cambia al más cercano al proyecto. No sabemos si hay matrícula.
// horasExtra > 0: el cambio ahorra esas horas al año respecto de no cambiar; < 0: las empeora.
export type Supuesto = { colegio: string; etiquetas: string[]; horasExtra: number }
export type Persona = { id: string; etiqueta: string; horasAnio: number | null; supuesto: { colegio: string; horasAnio: number } | null }
export type Opcion = { proyecto: Proyecto; escenario: Escenario; diferencia: ReturnType<typeof diferenciaAnual>; frase: string; plantilla: string; supuesto: Supuesto | null; personas: Persona[] }

// Todo lo que se muestra como resultado (titular, barras, tabla, resumen) sale del escenario SIN cambio de colegio.
export function comparar(ficha: Ficha, seleccion: string[], datos: Datos, entornoHoy: Entorno | null): { hoy: Escenario; opciones: Opcion[] } {
  const base = sinCambioDeColegio(ficha)
  const hoy = escenario(base, { id: 'hoy', entorno: entornoHoy }, datos.precios, datos.red)
  const horasAnio = (f: Ficha, p: Proyecto) => diferenciaAnual(escenario(f, { id: 'hoy', entorno: entornoHoy }, datos.precios, datos.red), escenario(f, p, datos.precios, datos.red))?.horas ?? null
  const opciones = seleccion.flatMap(id => {
    const proyecto = datos.proyectos.find(p => p.id === id)
    if (!proyecto) return []
    const e = escenario(base, proyecto, datos.precios, datos.red)
    const diferencia = diferenciaAnual(hoy, e)
    const colegio = proyecto.entorno.colegioCercano
    const cambian = colegio ? ficha.integrantes.filter(i => i.rol === 'estudio' && i.puedeCambiarColegio) : []
    const conCambio = cambian.length ? diferenciaAnual(hoy, escenario(ficha, proyecto, datos.precios, datos.red)) : null
    const supuesto = colegio && conCambio && diferencia ? { colegio: colegio.nombre, etiquetas: cambian.map(i => i.etiqueta), horasExtra: diferencia.horas - conCambio.horas } : null
    const personas = ficha.integrantes.map(i => {
      const sola = { ...base, integrantes: [base.integrantes.find(x => x.id === i.id)!] }
      const conColegio = supuesto && cambian.some(x => x.id === i.id) ? horasAnio({ ...ficha, integrantes: [i] }, proyecto) : null
      return { id: i.id, etiqueta: i.etiqueta, horasAnio: horasAnio(sola, proyecto),
        supuesto: conColegio === null ? null : { colegio: colegio!.nombre, horasAnio: conColegio } }
    })
    return [{ proyecto, escenario: e, diferencia, frase: fraseAnual(diferencia), plantilla: resumenPlantilla(hoy, e), supuesto, personas }]
  })
  return { hoy, opciones }
}
