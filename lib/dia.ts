// «Un día, hoy y allá»: ordena los eventos de cada escenario por integrante para dibujarlos.
import type { Escenario, Ficha, Integrante } from './tipos'

export type Viaje = { sale: string; entra: string; termina: string; llega: string; minutos: number; aPie: boolean; tramos?: string[] }
export type FilaDia = { id: string; etiqueta: string; rol: Integrante['rol']; hoy: Viaje | null; alla: Viaje | null }

export const aMinutos = (hora: string): number => { const [h, m] = hora.split(':').map(Number); return h * 60 + m }

function viaje(e: Escenario, i: Integrante): Viaje | null {
  const mios = e.eventos.filter(x => x.integranteId === i.id)
  const ida = mios.find(x => x.texto.includes('sale de casa')), vuelta = mios.find(x => x.texto.includes('llega de vuelta'))
  if (!ida || !vuelta) return null
  return { sale: ida.hora, entra: i.horaEntrada, termina: i.horaSalida, llega: vuelta.hora,
    minutos: (aMinutos(i.horaEntrada) - aMinutos(ida.hora) + 1440) % 1440, aPie: ida.texto.includes(' a pie'), ...(ida.tramos ? { tramos: ida.tramos } : {}) }
}

export const lineaDelDia = (f: Ficha, hoy: Escenario, otro: Escenario): FilaDia[] =>
  f.integrantes.map(i => ({ id: i.id, etiqueta: i.etiqueta, rol: i.rol, hoy: viaje(hoy, i), alla: viaje(otro, i) }))

export function rangoDelDia(filas: FilaDia[]): { desde: number; hasta: number } {
  const horas = filas.flatMap(f => [f.hoy, f.alla]).flatMap(v => (v ? [aMinutos(v.sale), aMinutos(v.llega)] : []))
  if (!horas.length) return { desde: 360, hasta: 1260 }
  return { desde: Math.floor(Math.min(...horas) / 60) * 60, hasta: Math.ceil(Math.max(...horas) / 60) * 60 }
}

export type ResumenDia = { diferencia: number | null; frase: string; sale: string; vuelve: string }

// El viaje de ida y el de vuelta se suponen iguales (así lo dice la nota de tiempos), por eso la diferencia del día es el doble.
export function resumirDia(f: FilaDia): ResumenDia {
  if (!f.hoy || !f.alla) return { diferencia: null, frase: 'Falta información para comparar este día.', sale: '', vuelve: '' }
  const diferencia = (f.hoy.minutos - f.alla.minutos) * 2
  const frase = diferencia > 0 ? `Viajarías ${diferencia} min menos al día.` : diferencia < 0 ? `Viajarías ${-diferencia} min más al día.` : 'Viajarías lo mismo.'
  return { diferencia, frase, sale: `Sales de casa a las ${f.alla.sale}; hoy a las ${f.hoy.sale}.`, vuelve: `Vuelves a las ${f.alla.llega}; hoy a las ${f.hoy.llega}.` }
}
