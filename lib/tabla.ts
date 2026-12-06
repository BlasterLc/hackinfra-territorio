// Filas de «lado a lado»: la primera columna es hoy. Lo que falta se dice, nunca se muestra como 0.
import type { Opcion } from './comparar'
import { metros, pesos } from './formato'
import type { Escenario } from './tipos'

export type FilaTabla = { titulo: string; valores: string[] }

const SIN = 'Sin dato'
const plata = (n: number | null) => (n === null ? SIN : pesos(n))
const lugar = (l: { nombre: string; metros: number } | null | undefined) => (l ? `${l.nombre.replace(/\s+/g, ' ')} · ${metros(l.metros)}` : SIN)

export function filasComparacion(hoy: Escenario, opciones: Pick<Opcion, 'escenario' | 'diferencia'>[]): FilaTabla[] {
  const columnas = [hoy, ...opciones.map(o => o.escenario)]
  const fila = (titulo: string, valor: (e: Escenario) => string): FilaTabla => ({ titulo, valores: columnas.map(valor) })
  const comparable = columnas.every(e => e.viviendaMes !== null && e.costoMoverseMes !== null)
  return [
    fila('Moverse al mes', e => plata(e.costoMoverseMes)),
    fila('Vivienda al mes', e => plata(e.viviendaMes)),
    // El escenario no separa «otros»: es lo que queda del total.
    fila('Cuentas y otros gastos', e => (e.faltan.includes('otros gastos') || e.totalMes === null ? SIN : pesos(e.totalMes - (e.costoMoverseMes ?? 0) - (e.viviendaMes ?? 0)))),
    fila('Total al mes con lo ingresado', e => (comparable ? plata(e.totalMes) : 'No comparable: falta vivienda')),
    fila('Horas al mes viajando', e => (e.horasMes === null ? SIN : `${Math.round(e.horasMes)} h`)),
    fila('Salud más cercana', e => lugar(e.entorno?.salud)),
    fila('Colegios a 1 km (gratuitos)', e => (e.entorno?.colegios1km ? `${e.entorno.colegios1km.total} (${e.entorno.colegios1km.gratuitos})` : SIN)),
    fila('Paradero', e => (e.entorno?.fueraDeRed ? 'Sin paradero Red a 800 m' : lugar(e.entorno?.paradero))),
    fila('Metro', e => lugar(e.entorno?.metro)),
    fila('Riesgo en el plan regulador', e => (!e.entorno?.riesgo ? SIN : e.entorno.riesgo.length ? e.entorno.riesgo.join(', ') : 'Sin zona marcada*')),
  ]
}
