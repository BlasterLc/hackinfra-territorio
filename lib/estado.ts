import { FICHA_VACIA } from './ejemplo'
import type { Ficha } from './tipos'

// Primero el subsidio y la ficha para el Serviu; después la proyección de vida (familia, proyectos, comparar).
export type Paso = 'modo' | 'subsidio' | 'ficha' | 'familia' | 'proyectos' | 'comparar'
export const MAXIMO_PROYECTOS = 3

export function alternarProyecto(sel: string[], id: string): string[] {
  if (sel.includes(id)) return sel.filter(s => s !== id)
  return sel.length >= MAXIMO_PROYECTOS ? sel : [...sel, id]
}

const esObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

export function cargarFicha(texto: string | null): Ficha {
  try {
    const f: unknown = JSON.parse(texto ?? 'null')
    if (esObjeto(f) && Array.isArray(f.integrantes) && esObjeto(f.gastos)
      && esObjeto(f.viviendaPorProyecto) && esObjeto(f.postulacion)) return f as Ficha
  } catch { /* lo guardado no es legible: se parte de cero */ }
  return FICHA_VACIA
}

export function filtrarPorComuna<T extends { comuna: string }>(lista: T[], comuna: string): T[] {
  return comuna ? lista.filter(p => p.comuna === comuna) : lista
}
