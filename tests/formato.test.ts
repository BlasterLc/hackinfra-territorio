import { expect, test } from 'vitest'
import { avance } from '../lib/carrera'
import { fraseAnual, metros, pesos } from '../lib/formato'

test('pesos y metros', () => {
  expect(pesos(null)).toBe('sin dato'); expect(pesos(112000)).toBe('$112.000'); expect(pesos(7823.7)).toBe('$7.824')
  expect(metros(1800)).toBe('1,8 km'); expect(metros(350)).toBe('350 m'); expect(metros(null)).toBe('sin dato')
})
test('frase anual', () => {
  expect(fraseAnual({ horas: 160, jornadas: 20 })).toBe('160 horas más al año viajando: 20 jornadas de 8 horas')
  expect(fraseAnual({ horas: -160, jornadas: -20 })).toMatch(/^160 horas menos/)
  expect(fraseAnual(null)).toBe('sin dato')
})
test('avance de la carrera', () => {
  expect(avance(40, 10)).toBe(0.25); expect(avance(40, 90)).toBe(1); expect(avance(0, 0)).toBe(1)
})
