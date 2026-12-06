import type { Ficha, Integrante } from './tipos'

export function faltantesMinimos(f: Ficha): string[] {
  const faltan: string[] = []
  if (!f.hogar) faltan.push('dónde viven')
  if (!f.integrantes.length) faltan.push('al menos un integrante')
  for (const i of f.integrantes) if (!i.destino) faltan.push(`destino de ${i.etiqueta}`)
  return faltan
}

// Vacío o inválido es «no sé», nunca 0.
export function numeroOpcional(texto: string): number | null {
  const n = Number(texto.trim())
  return texto.trim() && Number.isFinite(n) && n >= 0 ? n : null
}

export function nuevoIntegrante(actuales: Integrante[], rol: Integrante['rol']): Integrante {
  const base = rol === 'trabajo' ? 'Adulto' : 'Estudiante'
  let n = 1
  while (actuales.some(i => i.etiqueta === `${base} ${n}`)) n++
  return {
    id: `${base.toLowerCase()}-${n}`, etiqueta: `${base} ${n}`, rol, destino: null, destinoNombre: null,
    diasSemana: 5, medio: 'transporte', horaEntrada: rol === 'trabajo' ? '08:30' : '08:00',
    horaSalida: rol === 'trabajo' ? '18:00' : '15:30', puedeCambiarColegio: false,
  }
}
