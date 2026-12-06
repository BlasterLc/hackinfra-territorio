import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')
const css = leer('src/estilos.css')

test('cada enlace «Ver fuente» dice de qué requisito es, para quien lo oye sin ver la fila', () => {
  const r = leer('src/components/siguiente/Requisitos.tsx')
  expect(r).toContain('aria-label={`Ver fuente de: ${r.corto}`}')
})

test('«Ver fuente», «Más detalle» y «Tus datos» tienen un área táctil de al menos 44 px', () => {
  expect(css).toMatch(/\.requisito a \{[^}]*min-height: 44px/)
  expect(css).toMatch(/\.requisito \.mas summary \{[^}]*min-height: 44px/)
  expect(css).toMatch(/footer summary \{[^}]*min-height: 44px/)
})

test('los enlaces del requisito no cambian de tamaño ni de color: solo ganan área', () => {
  expect(css).toMatch(/\.requisito a \{[^}]*display: inline-flex/)
  expect(css).toMatch(/\.requisito a \{[^}]*align-items: center/)
})
