import { CONFIG } from './config'
import { trayecto } from './geo'
import { viajeRed, type Red } from './red'
import type { Entorno, Escenario, Evento, Ficha, Precios, Proyecto, Trayecto } from './tipos'

function sumarHora(hora: string, minutos: number): string {
  const [h, m] = hora.split(':').map(Number)
  const t = (((h * 60 + m + minutos) % 1440) + 1440) % 1440
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

export const salidaPara = (horaEntrada: string, minutos: number): string => sumarHora(horaEntrada, -Math.ceil(minutos))

const COMO: Record<Trayecto['modo'], string> = { pie: 'a pie', auto: 'en auto', transporte: 'en transporte público' }

// Misma ficha, pero cada estudiante va a su destino de hoy: el cálculo que no depende de cambiar de colegio.
export const sinCambioDeColegio = (ficha: Ficha): Ficha => ({ ...ficha, integrantes: ficha.integrantes.map(i => ({ ...i, puedeCambiarColegio: false })) })

export function escenario(ficha: Ficha, destino: { id: 'hoy'; entorno: Entorno | null } | Proyecto, precios: Precios, red?: Red): Escenario {
  const proyecto = 'punto' in destino ? destino : null
  const origen = proyecto ? proyecto.punto : ficha.hogar
  const faltan = new Set<string>()
  const eventos: Evento[] = []
  let costo = 0, km = 0, horas = 0, viajeros = 0, costoIncompleto = false, horasIncompletas = false
  if (!origen) faltan.add('dónde viven')

  for (const i of ficha.integrantes) {
    const cercano = proyecto && i.rol === 'estudio' && i.puedeCambiarColegio ? proyecto.entorno.colegioCercano : null
    const meta = cercano ? cercano.punto : i.destino
    if (!meta) faltan.add(`destino de ${i.etiqueta}`)
    if (!meta || !origen) continue
    viajeros++
    let t = trayecto(origen, meta, i.medio)
    let tramos: string[] | undefined
    const viajesMes = 2 * i.diasSemana * CONFIG.SEMANAS_MES
    km += 2 * i.diasSemana * t.km
    // Sin paradero Red cerca no hay base para estimar el viaje en transporte público.
    if (t.modo === 'transporte' && destino.entorno?.fueraDeRed) {
      costoIncompleto = horasIncompletas = true
      faltan.add('transporte público: sin paradero Red a 800 m')
      continue
    }
    if (t.modo === 'transporte' && red) {
      const v = viajeRed(red, origen, meta)
      if (!v) {
        costoIncompleto = horasIncompletas = true
        faltan.add('transporte público: sin recorrido programado a esa hora')
        continue
      }
      t = { ...t, minutos: v.minutos, modo: v.tramos.length ? 'transporte' : 'pie' }
      if (v.tramos.length) tramos = v.tramos
    }
    horas += (viajesMes * t.minutos) / 60
    if (t.modo === 'auto') {
      if (precios.bencinaClpL === null) { costoIncompleto = true; faltan.add('precio de bencina') }
      else costo += ((t.km * viajesMes) / (ficha.gastos.rendimientoKmL || CONFIG.RENDIMIENTO_KM_L)) * precios.bencinaClpL
    } else if (t.modo === 'transporte') {
      const tarifa = i.rol === 'estudio' ? precios.tarifaEstudianteClp ?? precios.tarifaClp : precios.tarifaClp
      if (tarifa === null) { costoIncompleto = true; faltan.add('tarifa de transporte') }
      else costo += viajesMes * tarifa
    }
    const detalle = `${Math.ceil(t.minutos)} min ${COMO[t.modo]}${tramos ? ` (${tramos.join(' → ')})` : ''}, estimado`
    const recorrido = tramos ? { tramos } : {}
    eventos.push(
      { hora: salidaPara(i.horaEntrada, t.minutos), integranteId: i.id, ...recorrido, texto: `${i.etiqueta} sale de casa (${detalle})` },
      { hora: sumarHora(i.horaSalida, Math.ceil(t.minutos)), integranteId: i.id, ...recorrido, texto: `${i.etiqueta} llega de vuelta (${detalle})` },
    )
  }
  if (!viajeros) faltan.add('integrantes con destino')

  const costoMoverseMes = viajeros && !costoIncompleto ? costo : null
  const viviendaMes = proyecto ? ficha.viviendaPorProyecto[proyecto.id] ?? null : ficha.gastos.viviendaActual
  if (viviendaMes === null) faltan.add('costo de vivienda')
  if (ficha.gastos.otros === null) faltan.add('otros gastos')
  const conDato = [costoMoverseMes, viviendaMes, ficha.gastos.otros].filter((n): n is number => n !== null)

  return {
    id: destino.id, nombre: proyecto ? proyecto.nombre : 'Hoy', costoMoverseMes, viviendaMes,
    totalMes: conDato.length ? conDato.reduce((a, b) => a + b, 0) : null,
    kmSemana: viajeros ? km : null, horasMes: viajeros && !horasIncompletas ? horas : null,
    eventos: eventos.sort((a, b) => a.hora.localeCompare(b.hora)),
    entorno: destino.entorno, faltan: [...faltan],
  }
}

export function diferenciaAnual(hoy: Pick<Escenario, 'horasMes' | 'costoMoverseMes'>, otro: Pick<Escenario, 'horasMes' | 'costoMoverseMes'>): { horas: number; jornadas: number; clp: number | null } | null {
  if (hoy.horasMes === null || otro.horasMes === null) return null
  const horas = Math.round(((otro.horasMes - hoy.horasMes) / CONFIG.SEMANAS_MES) * CONFIG.SEMANAS_ANIO)
  const clp = hoy.costoMoverseMes === null || otro.costoMoverseMes === null ? null : Math.round((otro.costoMoverseMes - hoy.costoMoverseMes) * 12)
  return { horas, jornadas: Math.round(horas / CONFIG.HORAS_JORNADA), clp }
}
