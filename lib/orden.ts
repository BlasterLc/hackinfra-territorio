// Ordena todos los proyectos para una familia. Es el mismo cálculo de la comparación, uno por proyecto.
import { diferenciaAnual, escenario, sinCambioDeColegio } from './calculos'
import type { Datos } from './comparar'
import type { Entorno, Escenario, Ficha, Proyecto } from './tipos'

export type Criterio = 'horas' | 'costo'
export type Puesto = { proyecto: Proyecto; escenario: Escenario; diferencia: ReturnType<typeof diferenciaAnual> }

export function ordenarProyectos(fichaCompleta: Ficha, datos: Datos, entornoHoy: Entorno | null, criterio: Criterio): { puestos: Puesto[]; sinDato: Puesto[] } {
  const ficha = sinCambioDeColegio(fichaCompleta)  // el mismo supuesto que el titular de Comparar: sin cambio de colegio
  const hoy = escenario(ficha, { id: 'hoy', entorno: entornoHoy }, datos.precios, datos.red)
  const todos = datos.proyectos.map(proyecto => {
    const e = escenario(ficha, proyecto, datos.precios, datos.red)
    return { proyecto, escenario: e, diferencia: diferenciaAnual(hoy, e) }
  })
  const [primero, segundo] = criterio === 'horas' ? (['horasMes', 'costoMoverseMes'] as const) : (['costoMoverseMes', 'horasMes'] as const)
  const valor = (p: Puesto, k: typeof primero | typeof segundo) => p.escenario[k] ?? Number.POSITIVE_INFINITY
  // Sin el dato del criterio no hay puesto: va aparte, nunca como 0.
  const puestos = todos.filter(p => p.escenario[primero] !== null)
    .sort((a, b) => valor(a, primero) - valor(b, primero) || valor(a, segundo) - valor(b, segundo) || 0)
  return { puestos, sinDato: todos.filter(p => p.escenario[primero] === null) }
}
