// Filas de «lado a lado»: la primera columna es hoy. Lo que falta se dice, nunca se muestra como 0.
import type { Opcion } from './comparar'
import { metros, pesos } from './formato'
import type { Escenario } from './tipos'

// «dato»: sale de una fuente pública o de lo que ingresó la familia. «estimacion»: lo calculamos con supuestos.
export type Tipo = 'dato' | 'estimacion'
export type FilaTabla = { titulo: string; tipo: Tipo; valores: string[] }

export const NOMBRE_TIPO: Record<Tipo, string> = { dato: 'Dato', estimacion: 'Estimación' }
export const EXPLICA_TIPO: Record<Tipo, string> = {
  dato: 'viene de una fuente pública o de lo que ingresaste',
  estimacion: 'la calculamos en línea recta con velocidad media y la tarifa vigente; no considera rutas, Metro ni tráfico',
}

const SIN = 'Sin dato'
const plata = (n: number | null) => (n === null ? SIN : pesos(n))
const lugar = (l: { nombre: string; metros: number } | null | undefined) => (l ? `${l.nombre.replace(/\s+/g, ' ')} · ${metros(l.metros)}` : SIN)

// Horas al año pasadas a jornadas de 8 horas, frente a hoy.
export function diferenciaCorta(d: Opcion['diferencia']): string {
  if (!d) return SIN
  if (d.horas === 0) return 'Igual que hoy'
  return `${Math.abs(d.horas)} h ${d.horas > 0 ? 'más' : 'menos'} · ${Math.abs(d.jornadas)} jornadas de 8 h`
}

export function filasComparacion(hoy: Escenario, opciones: Pick<Opcion, 'escenario' | 'diferencia'>[]): FilaTabla[] {
  const columnas = [hoy, ...opciones.map(o => o.escenario)]
  const fila = (titulo: string, tipo: Tipo, valor: (e: Escenario) => string): FilaTabla => ({ titulo, tipo, valores: columnas.map(valor) })
  const faltaVivienda = columnas.some(e => e.viviendaMes === null)
  const faltaTransporte = columnas.some(e => e.costoMoverseMes === null)
  const total = (e: Escenario) => (faltaVivienda ? 'No comparable: falta vivienda' : faltaTransporte ? 'No comparable: falta transporte' : plata(e.totalMes))
  return [
    fila('Moverse al mes', 'estimacion', e => plata(e.costoMoverseMes)),
    fila('Horas al mes viajando', 'estimacion', e => (e.horasMes === null ? SIN : `${Math.round(e.horasMes)} h`)),
    { titulo: 'Horas al año frente a hoy', tipo: 'estimacion', valores: ['Punto de partida', ...opciones.map(o => diferenciaCorta(o.diferencia))] },
    fila('Vivienda al mes', 'dato', e => plata(e.viviendaMes)),
    // El escenario no separa «otros»: es lo que queda del total.
    fila('Otros gastos', 'dato', e => (e.faltan.includes('otros gastos') || e.totalMes === null ? SIN : pesos(e.totalMes - (e.costoMoverseMes ?? 0) - (e.viviendaMes ?? 0)))),
    fila('Total al mes con lo ingresado', 'estimacion', total),
    fila('Salud más cercana', 'dato', e => lugar(e.entorno?.salud)),
    fila('Colegios a 1 km (gratuitos)', 'dato', e => (e.entorno?.colegios1km ? `${e.entorno.colegios1km.total} (${e.entorno.colegios1km.gratuitos})` : SIN)),
    fila('Paradero', 'dato', e => (e.entorno?.fueraDeRed ? 'Sin paradero Red a 800 m' : lugar(e.entorno?.paradero))),
    fila('Metro', 'dato', e => lugar(e.entorno?.metro)),
    fila('Riesgo en el plan regulador', 'dato', e => (!e.entorno?.riesgo ? SIN : e.entorno.riesgo.length ? e.entorno.riesgo.join(', ') : 'Sin zona marcada*')),
  ]
}
