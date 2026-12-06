// «Mi ficha»: lo que se muestra de lo guardado en este navegador. No hay cuentas ni servidor.
import { FAMILIA_EJEMPLO, FICHA_VACIA } from './ejemplo'
import type { Ficha, Requisito } from './tipos'

const valores = (o: object) => Object.values(o).every(v => v === null)

export const estaVacia = (f: Ficha): boolean =>
  !f.hogar && !f.integrantes.length && valores(f.gastos) && valores(f.postulacion) && valores(f.viviendaPorProyecto)

export const esEjemplo = (f: Ficha): boolean =>
  JSON.stringify([f.hogar, f.hogarNombre, f.integrantes]) === JSON.stringify([FAMILIA_EJEMPLO.hogar, FAMILIA_EJEMPLO.hogarNombre, FAMILIA_EJEMPLO.integrantes])

// Qué hay guardado: nada, la familia de ejemplo sin tocar, o datos de la persona (incluido un ejemplo editado).
export const estadoGuardado = (f: Ficha): 'vacio' | 'ejemplo' | 'propio' =>
  estaVacia(f) ? 'vacio' : JSON.stringify(f) === JSON.stringify(FAMILIA_EJEMPLO) ? 'ejemplo' : 'propio'

export const hayAlgoPropio = (f: Ficha): boolean => f !== FICHA_VACIA && !estaVacia(f) && !esEjemplo(f)

const TEXTOS: [Requisito['estado'], string][] = [
  ['cumple', 'cumple según lo declarado'], ['no_cumple', 'no cumple'], ['falta_dato', 'con dato faltante'], ['revisar', 'por revisar'],
]

export const resumenRequisitos = (lista: Requisito[]): string =>
  TEXTOS.flatMap(([estado, texto]) => {
    const n = lista.filter(r => r.estado === estado).length
    return n ? [`${n} ${texto}`] : []
  }).join(' · ')
