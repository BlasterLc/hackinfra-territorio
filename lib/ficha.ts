import { NOMBRE_SUBSIDIO } from './pasos'
// Herramientas que usan voz y chat. Los argumentos vienen de un modelo: se validan todos.
import { enRM } from './lugares'
import type { Ficha, Integrante } from './tipos'
import { nuevoIntegrante } from './validar-ficha'

export type Llamada = {
  nombre: 'agregar_integrante' | 'fijar_lugar' | 'fijar_gasto' | 'fijar_postulacion'
  args: Record<string, unknown>
}
export type Resultado = { ficha: Ficha; mensaje: string; ok: boolean }

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/
const entre = (v: unknown, min: number, max: number): v is number => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max

export function aplicarHerramienta(f: Ficha, c: Llamada): Resultado {
  const a = c.args ?? {}
  const no = (mensaje: string): Resultado => ({ ficha: f, mensaje, ok: false })
  const si = (ficha: Ficha, mensaje: string): Resultado => ({ ficha, mensaje, ok: true })

  // Copia solo los campos presentes y válidos; null si alguno es inválido o no vino ninguno.
  function tomar(reglas: Record<string, (v: unknown) => boolean>): Record<string, unknown> | null {
    const r: Record<string, unknown> = {}
    for (const [k, valido] of Object.entries(reglas)) {
      if (a[k] === undefined || a[k] === null) continue
      if (!valido(a[k])) return null
      r[k] = a[k]
    }
    return r
  }

  if (c.nombre === 'agregar_integrante') {
    if (a.rol !== 'trabajo' && a.rol !== 'estudio') return no('Falta saber si trabaja o estudia.')
    if (f.integrantes.length >= 8) return no('Ya hay 8 integrantes.')
    const extra = tomar({
      medio: v => v === 'auto' || v === 'transporte', diasSemana: v => entre(v, 1, 7) && Number.isInteger(v),
      horaEntrada: v => HORA.test(String(v)), horaSalida: v => HORA.test(String(v)), puedeCambiarColegio: v => typeof v === 'boolean',
    })
    if (!extra) return no('Algún dato del integrante no es válido.')
    const nuevo = { ...nuevoIntegrante(f.integrantes, a.rol), ...extra } as Integrante
    return si({ ...f, integrantes: [...f.integrantes, nuevo] }, `Agregado ${nuevo.etiqueta} (id ${nuevo.id}).`)
  }

  if (c.nombre === 'fijar_lugar') {
    if (!entre(a.lat, -90, 90) || !entre(a.lon, -180, 180) || !enRM({ lat: a.lat, lon: a.lon })) return no('Ese punto está fuera de la Región Metropolitana.')
    const punto = { lat: a.lat, lon: a.lon }
    const nombre = String(a.nombre ?? 'Punto marcado').slice(0, 80)
    if (a.quien === 'hogar') return si({ ...f, hogar: punto, hogarNombre: nombre }, 'Casa marcada.')
    if (!f.integrantes.some(i => i.id === a.quien)) return no('No existe ese integrante.')
    return si({ ...f, integrantes: f.integrantes.map(i => (i.id === a.quien ? { ...i, destino: punto, destinoNombre: nombre } : i)) }, 'Destino marcado.')
  }

  if (c.nombre === 'fijar_gasto') {
    const monto = (v: unknown) => entre(v, 0, 100_000_000)
    const g = tomar({ viviendaActual: monto, otros: monto })
    return g && Object.keys(g).length ? si({ ...f, gastos: { ...f.gastos, ...g } }, 'Gasto anotado.') : no('El monto no es válido.')
  }

  if (c.nombre === 'fijar_postulacion') {
    const bool = (v: unknown) => typeof v === 'boolean'
    const uf = (v: unknown) => entre(v, 0, 100_000)
    const p = tomar({
      tramoRSH: v => entre(v, 0, 100), ahorroUF: uf, ahorroAcreditadoUF: uf, tipoSubsidio: v => typeof v === 'string' && v in NOMBRE_SUBSIDIO,
      subsidioSinAplicar: bool, duenoVivienda: bool, subsidioAntes: bool, cedulaVigente: bool, claveUnica: bool, minvuConecta: bool,
      edad: v => entre(v, 0, 120) && Number.isInteger(v), cuentaAhorro12m: bool, personasNucleo: v => entre(v, 1, 30) && Number.isInteger(v),
      ingresoMensualCLP: v => entre(v, 0, 999_999_999),
    })
    return p && Object.keys(p).length ? si({ ...f, postulacion: { ...f.postulacion, ...p } }, 'Dato anotado.') : no('El dato no es válido.')
  }

  return no('Herramienta desconocida.')
}
