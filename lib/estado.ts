import { FICHA_VACIA } from './ejemplo'
import type { Ficha } from './tipos'

export type Paso = 'modo' | 'subsidio' | 'ficha' | 'proyectos' | 'comparar' | 'siguiente' | 'perfil'
// Subsidio, proyección de vida y, al final, la ficha para el Serviu: así el código ya lleva los proyectos elegidos.
// Los ids antiguos se mantienen.
export const PASOS_FLUJO: [Paso, string][] = [
  ['subsidio', 'Tu subsidio'], ['ficha', 'Tu vida hoy'], ['proyectos', 'Proyectos'],
  ['comparar', 'Comparar'], ['siguiente', 'Tu ficha'], ['perfil', 'Mi perfil'],
]
// El ejemplo parte en el resultado, que es lo que se quiere mostrar primero.
export const PASO_DEL_EJEMPLO: Paso = 'comparar'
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

export function cargarSeleccion(texto: string | null): string[] {
  try {
    const v: unknown = JSON.parse(texto ?? '[]')
    if (Array.isArray(v)) return [...new Set(v.filter((x): x is string => typeof x === 'string'))].slice(0, MAXIMO_PROYECTOS)
  } catch { /* lo guardado no es legible */ }
  return []
}
