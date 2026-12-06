// Lo que comparten voz y chat: herramientas del agente, contexto inicial y textos en pantalla.
import { aplicarHerramienta, type Llamada } from './ficha'
import { pesos } from './formato'
import type { Candidato } from './lugares'
import type { Ficha } from './tipos'

export type Mensaje = { de: 'user' | 'ai'; texto: string }

export const agregarMensaje = (lista: Mensaje[], m: Mensaje): Mensaje[] => {
  const ultimo = lista[lista.length - 1]
  return ultimo && ultimo.de === m.de && ultimo.texto === m.texto ? lista : [...lista, m]
}

// Los datos de postulación solo se anotan si la persona aceptó dictarlos (consentimiento aparte); si no, la herramienta los rechaza.
// La ficha se lee y escribe por funciones: el agente puede llamar varias herramientas antes de que la pantalla se redibuje.
export function crearHerramientas(leer: () => Ficha, escribir: (f: Ficha) => void,
  buscar: (texto: string) => Promise<Candidato[]>, mostrar: (c: Candidato[]) => void, dictado: () => boolean = () => false) {
  const aplicar = (nombre: Llamada['nombre']) => (args: Record<string, unknown>) => {
    const r = aplicarHerramienta(leer(), { nombre, args })
    if (r.ok) escribir(r.ficha)
    return r.mensaje
  }
  return {
    buscar_lugar: async (args: Record<string, unknown>) => {
      const c = await buscar(String(args.texto ?? ''))
      mostrar(c)
      return c.length ? JSON.stringify({ opciones: c.map(x => ({ nombre: x.nombre, lat: x.punto.lat, lon: x.punto.lon })) })
        : 'Sin resultados. Pide otra referencia o sugiere usar el formulario y tocar el mapa.'
    },
    agregar_integrante: aplicar('agregar_integrante'),
    fijar_lugar: (args: Record<string, unknown>) => { const m = aplicar('fijar_lugar')(args); mostrar([]); return m },
    fijar_gasto: aplicar('fijar_gasto'),
    fijar_postulacion: (args: Record<string, unknown>) =>
      dictado() ? aplicar('fijar_postulacion')(args) : 'La persona no aceptó dictar datos de postulación: no los pidas ni los anotes; se completan en el formulario.',
  }
}

export function contextoFicha(f: Ficha, dictado = false): string | null {
  const postulacion = dictado
    ? 'La persona aceptó dictar sus datos de postulación: después de lo de su vida, pregúntalos uno a uno y anótalos con fijar_postulacion.'
    : 'No preguntes ni anotes datos de postulación.'
  if (!f.hogar && !f.integrantes.length) return dictado ? postulacion : null
  const quienes = f.integrantes.map(i => `${i.id} (${i.rol}, ${i.destino ? 'destino marcado' : 'falta destino'})`).join(', ')
  return `Ya anotado en pantalla, no lo preguntes de nuevo. ${f.hogar ? 'Casa marcada.' : 'Falta la casa.'} Integrantes: ${quienes || 'ninguno'}. ${postulacion}`
}

export function resumenFicha(f: Ficha): [string, string][] {
  const { tramoRSH, ahorroUF, subsidioSinAplicar: s } = f.postulacion
  return [
    ['Vive en', f.hogarNombre ?? 'Sin marcar'],
    ...f.integrantes.map((i): [string, string] =>
      [i.etiqueta, `${i.destinoNombre ?? 'Sin destino'} · ${i.horaEntrada} a ${i.horaSalida} · ${i.medio === 'auto' ? 'auto' : 'transporte público'}`]),
    ['Vivienda al mes', f.gastos.viviendaActual === null ? 'Sin dato' : pesos(f.gastos.viviendaActual)],
    ['Cuentas y otros gastos', f.gastos.otros === null ? 'Sin dato' : pesos(f.gastos.otros)],
    ['Registro Social de Hogares', tramoRSH === null ? 'Sin dato' : `${tramoRSH}%`],
    ['Ahorro', ahorroUF === null ? 'Sin dato' : `${ahorroUF} UF`],
    ['Subsidio sin aplicar', s === null ? 'Sin dato' : s ? 'Sí' : 'No'],
  ]
}
