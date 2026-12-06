import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { hayDatosDeclarados } from '../lib/requisitos'

const leer = (p: string) => readFileSync(p, 'utf8')

test('sin ninguna respuesta de postulación no hay nada que evaluar', () => {
  expect(hayDatosDeclarados(FICHA_VACIA.postulacion)).toBe(false)
})

test('con una sola respuesta ya hay algo que mostrar, también si es «No»', () => {
  expect(hayDatosDeclarados({ ...FICHA_VACIA.postulacion, tramoRSH: 60 })).toBe(true)
  expect(hayDatosDeclarados({ ...FICHA_VACIA.postulacion, duenoVivienda: false })).toBe(true)
  expect(hayDatosDeclarados({ ...FICHA_VACIA.postulacion, ahorroUF: 0 })).toBe(true)
})

test('la familia de ejemplo tiene datos declarados', () => {
  expect(hayDatosDeclarados(FAMILIA_EJEMPLO.postulacion)).toBe(true)
})

test('«Tu subsidio» muestra los programas solo cuando hay datos y, antes, una línea que explica cuándo aparecen', () => {
  expect(leer('src/components/subsidio/Subsidio.tsx')).toContain('<Programas ficha={fichaVista}')
  const t = leer('src/components/subsidio/Programas.tsx')
  expect(t).toContain('!hayDatosDeclarados(ficha.postulacion)')
  expect(t).toContain('Aquí verás a qué programas podrías postular a medida que respondas.')
  expect(t.indexOf('!hayDatosDeclarados')).toBeLessThan(t.indexOf('evaluarProgramas(ficha).map'))
})
