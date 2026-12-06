import { describe, expect, test } from 'vitest'
import { FICHA_VACIA } from '../lib/ejemplo'
import { evaluarProgramas } from '../lib/programas'
import type { Ficha } from '../lib/tipos'

const con = (p: Partial<Ficha['postulacion']>): Ficha => ({ ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, ...p } })
const ver = (f: Ficha, id: 'ds19' | 'ds49' | 'ds1') => evaluarProgramas(f).find(r => r.id === id)!

describe('redacción del DS1', () => {
  const base = { ahorroUF: 300, duenoVivienda: false, subsidioAntes: false, edad: 30, cuentaAhorro12m: true }
  test('varios tramos: «los tramos 1, 2 y 3», nunca «el tramos»', () => {
    const m = ver(con({ ...base, tramoRSH: 50 }), 'ds1').motivo
    expect(m).toContain('los tramos')
    expect(m).not.toMatch(/\bel tramos\b/)
  })
  test('un solo tramo: «el tramo 4»', () => {
    const m = ver(con({ ...base, tramoRSH: 85, ahorroUF: 250, cuentaAhorro12m: false }), 'ds1').motivo
    expect(m).toMatch(/\bel tramo 4\b/)
  })
})

describe('DS49: el llamado no está abierto', () => {
  test('aunque cumpla lo declarado, avisa que el llamado de 2025 no se realizó y que no hay llamado abierto confirmado', () => {
    const m = ver(con({ tramoRSH: 30, ahorroUF: 12, duenoVivienda: false, subsidioAntes: false }), 'ds49')
    expect(m.estado).toBe('cumple')
    expect(m.motivo).toMatch(/no se realizó/i)
    expect(m.motivo).toMatch(/confirma .* Serviu/i)
  })
})
