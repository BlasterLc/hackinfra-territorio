import type { Requisito } from './tipos'

// Qué cambia en la ventanilla para ESTE caso. Solo cuenta lo que la familia declaró en la ficha:
// no mide el volumen real de consultas del Serviu ni verifica nada.
export type Contraste = {
  total: number
  declarados: number // requisitos que ya vienen respondidos (cumple, no cumple o por revisar)
  cumple: number
  porRevisar: number
  noCumple: number
  porAclarar: string[] // lo que la familia no supo responder: es lo único que el funcionario debe preguntar
}

export function contrasteVentanilla(lista: Pick<Requisito, 'corto' | 'estado'>[]): Contraste {
  const cuenta = (e: Requisito['estado']) => lista.filter(r => r.estado === e).length
  const porAclarar = lista.filter(r => r.estado === 'falta_dato').map(r => r.corto)
  return {
    total: lista.length,
    declarados: lista.length - porAclarar.length,
    cumple: cuenta('cumple'),
    porRevisar: cuenta('revisar'),
    noCumple: cuenta('no_cumple'),
    porAclarar,
  }
}
