import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { faltantesMinimos, nuevoIntegrante, numeroOpcional } from '../lib/validar-ficha'

test('la ficha vacía dice qué falta', () => {
  expect(faltantesMinimos(FICHA_VACIA)).toEqual(expect.arrayContaining(['dónde viven', 'al menos un integrante']))
})

test('un integrante sin destino se nombra', () => {
  const [adulto, estudiante] = FAMILIA_EJEMPLO.integrantes
  const f = { ...FAMILIA_EJEMPLO, integrantes: [adulto, { ...estudiante, destino: null }] }
  expect(faltantesMinimos(f)).toContain('destino de Estudiante 1')
})

test('la familia de ejemplo está completa', () => {
  expect(faltantesMinimos(FAMILIA_EJEMPLO)).toEqual([])
})

test.each([['', null], ['  ', null], ['abc', null], ['-5', null], ['0', 0], ['300000', 300000]])(
  'un monto escrito «%s» queda como %s', (t, esperado) => {
    expect(numeroOpcional(t as string)).toBe(esperado)
  })

test('las etiquetas no se repiten al borrar y agregar integrantes', () => {
  const uno = nuevoIntegrante([], 'trabajo')
  const dos = nuevoIntegrante([uno], 'trabajo')
  expect([uno.etiqueta, dos.etiqueta]).toEqual(['Adulto 1', 'Adulto 2'])
  expect(nuevoIntegrante([dos], 'trabajo').etiqueta).toBe('Adulto 1')
  expect(nuevoIntegrante([uno], 'estudio')).toMatchObject({ etiqueta: 'Estudiante 1', destino: null })
})
