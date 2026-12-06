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

// Tramos del Registro Social de Hogares: de 40 hacia arriba, de a decenas. Hasta 40% es un solo tramo.
export const TRAMOS_RSH: { valor: number; texto: string }[] = [
  { valor: 40, texto: 'Hasta 40%' },
  ...[50, 60, 70, 80, 90, 100].map(valor => ({ valor, texto: `${valor}%` })),
]

// UF: solo dígitos y una coma decimal. Un punto escrito pasa a coma (y se avisa): descartarlo convertiría 12.5 en 125.
export function filtrarUF(nuevo: string, _anterior: string): { texto: string; punto: boolean } {
  const punto = nuevo.includes('.')
  const limpio = nuevo.replace(/\./g, ',').replace(/[^\d,]/g, '')
  const i = limpio.indexOf(',')
  return { texto: i < 0 ? limpio : limpio.slice(0, i + 1) + limpio.slice(i + 1).replace(/,/g, ''), punto }
}
export function ufDeTexto(texto: string): number | null {
  const n = Number(texto.replace(',', '.'))
  return /\d/.test(texto) && Number.isFinite(n) ? n : null
}
export const ufATexto = (n: number | null | undefined): string => (n == null ? '' : String(n).replace('.', ','))
