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

test('«Tu subsidio» muestra los requisitos solo cuando hay datos y, antes, una línea que explica cuándo aparecen', () => {
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).toContain('hayDatosDeclarados(fichaVista.postulacion)')
  expect(s).toContain('Aquí verás qué pide el programa a medida que respondas.')
  expect(s).toMatch(/hayDatosDeclarados\(fichaVista\.postulacion\) \? \([\s\S]*<details className="tarjeta" open=\{ancho\}>/)
})
