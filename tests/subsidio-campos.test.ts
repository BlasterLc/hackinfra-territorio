import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { filtrarUF, TRAMOS_RSH, ufATexto, ufDeTexto } from '../lib/validar-ficha'

test('los tramos del Registro Social van de a decenas, sin tramos inventados como 15%', () => {
  expect(TRAMOS_RSH.map(t => t.valor)).toEqual([40, 50, 60, 70, 80, 90, 100])
  expect(TRAMOS_RSH[0].texto).toBe('Hasta 40%')
})

test('el ahorro en UF solo admite dígitos y una coma, un punto escrito pasa a coma', () => {
  expect(filtrarUF('12,5', '')).toEqual({ texto: '12,5', punto: false })
  expect(filtrarUF('12,', '')).toEqual({ texto: '12,', punto: false })
  expect(filtrarUF('abc1,2,3', '')).toEqual({ texto: '1,23', punto: false })
  expect(filtrarUF('12.', '12')).toEqual({ texto: '12,', punto: true })
  expect(filtrarUF('12.5', '12')).toEqual({ texto: '12,5', punto: true })
})

test('la coma se lee como decimal y lo vacío es «sin dato», no cero', () => {
  expect(ufDeTexto('12,5')).toBe(12.5)
  expect(ufDeTexto('12,')).toBe(12)
  expect(ufDeTexto('')).toBeNull()
  expect(ufDeTexto(',')).toBeNull()
  expect(ufATexto(12.5)).toBe('12,5')
  expect(ufATexto(null)).toBe('')
})

test('todas las preguntas que comprueba el Serviu se piden, ninguna queda como «opcional»', () => {
  const t = readFileSync('src/components/formulario/Postulacion.tsx', 'utf8')
  expect(t).not.toMatch(/opcional|<details/)
})
