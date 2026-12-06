import QRCode from 'qrcode'
import { evaluarProgramas, type IdPrograma } from './programas'
import { evaluarRequisitos } from './requisitos'
import type { Ficha, Requisito } from './tipos'

// Solo esto viaja en el enlace: nunca ubicaciones, horarios ni gastos.
// `programas` es el estado por programa («cumple según lo declarado», etc.): nunca los valores que lo produjeron.
export type ResumenServiu = { v: 1; requisitos: { id: string; estado: Requisito['estado'] }[]; proyectos: string[]; subsidioSinAplicar: boolean | null
  programas: { id: IdPrograma; estado: Requisito['estado'] }[] }

export const resumenServiu = (f: Ficha, seleccion: string[]): ResumenServiu => ({
  v: 1, requisitos: evaluarRequisitos(f).map(({ id, estado }) => ({ id, estado })),
  proyectos: seleccion, subsidioSinAplicar: f.postulacion.subsidioSinAplicar,
  programas: evaluarProgramas(f).map(({ id, estado }) => ({ id, estado })),
})

const ESTADOS = ['cumple', 'no_cumple', 'falta_dato', 'revisar']
const PROGRAMAS = ['ds19', 'ds49', 'ds1']

export function codificar(r: ResumenServiu): string {
  const limpio: ResumenServiu = { v: 1, requisitos: r.requisitos.map(({ id, estado }) => ({ id, estado })), proyectos: r.proyectos, subsidioSinAplicar: r.subsidioSinAplicar, programas: r.programas.map(({ id, estado }) => ({ id, estado })) }
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(limpio)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodificar(s: string): ResumenServiu | null {
  try {
    const bytes = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
    const d = JSON.parse(new TextDecoder().decode(bytes)) as ResumenServiu
    // Los enlaces hechos antes de esta función no traen `programas`: se leen como lista vacía.
    const programas = Array.isArray(d.programas) ? d.programas : []
    const bien = d.v === 1 && programas.every(x => PROGRAMAS.includes(x.id) && ESTADOS.includes(x.estado)) && Array.isArray(d.requisitos) && d.requisitos.every(x => typeof x.id === 'string' && ESTADOS.includes(x.estado))
      && Array.isArray(d.proyectos) && d.proyectos.every(p => typeof p === 'string') && [true, false, null].includes(d.subsidioSinAplicar)
    return bien ? { v: 1, requisitos: d.requisitos.map(({ id, estado }) => ({ id, estado })), proyectos: d.proyectos, subsidioSinAplicar: d.subsidioSinAplicar, programas: programas.map(({ id, estado }) => ({ id, estado })) } : null
  } catch {
    return null
  }
}

export const urlServiu = (origen: string, r: ResumenServiu): string => `${origen}/serviu#d=${codificar(r)}`
export const qrSvg = (texto: string): Promise<string> => QRCode.toString(texto, { type: 'svg', margin: 1 })
