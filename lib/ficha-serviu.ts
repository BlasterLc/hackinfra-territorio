import QRCode from 'qrcode'
import { evaluarRequisitos } from './requisitos'
import type { Ficha, Requisito } from './tipos'

// Solo esto viaja en el enlace: nunca ubicaciones, horarios ni gastos.
export type ResumenServiu = { v: 1; requisitos: { id: string; estado: Requisito['estado'] }[]; proyectos: string[]; subsidioSinAplicar: boolean | null }

export const resumenServiu = (f: Ficha, seleccion: string[]): ResumenServiu => ({
  v: 1, requisitos: evaluarRequisitos(f).map(({ id, estado }) => ({ id, estado })),
  proyectos: seleccion, subsidioSinAplicar: f.postulacion.subsidioSinAplicar,
})

const ESTADOS = ['cumple', 'no_cumple', 'falta_dato', 'revisar']

export function codificar(r: ResumenServiu): string {
  const limpio: ResumenServiu = { v: 1, requisitos: r.requisitos.map(({ id, estado }) => ({ id, estado })), proyectos: r.proyectos, subsidioSinAplicar: r.subsidioSinAplicar }
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(limpio)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodificar(s: string): ResumenServiu | null {
  try {
    const bytes = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
    const d = JSON.parse(new TextDecoder().decode(bytes)) as ResumenServiu
    const bien = d.v === 1 && Array.isArray(d.requisitos) && d.requisitos.every(x => typeof x.id === 'string' && ESTADOS.includes(x.estado))
      && Array.isArray(d.proyectos) && d.proyectos.every(p => typeof p === 'string') && [true, false, null].includes(d.subsidioSinAplicar)
    return bien ? { v: 1, requisitos: d.requisitos.map(({ id, estado }) => ({ id, estado })), proyectos: d.proyectos, subsidioSinAplicar: d.subsidioSinAplicar } : null
  } catch {
    return null
  }
}

export const urlServiu = (origen: string, r: ResumenServiu): string => `${origen}/serviu#d=${codificar(r)}`
export const qrSvg = (texto: string): Promise<string> => QRCode.toString(texto, { type: 'svg', margin: 1 })
