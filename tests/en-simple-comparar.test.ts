import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const c = readFileSync('src/components/comparar/Comparar.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')

test('«En simple» vuelve a Comparar: el modelo redacta y, si falla o inventa cifras, queda la plantilla', () => {
  expect(c).toContain("import { directoEntre, entornoDe, pedirResumen } from '../../../lib/cliente'")
  expect(c).toMatch(/pedirResumen\(hoy, o\.escenario\)/)
  expect(c).toMatch(/resumenes\[clave\] \?\? o\.plantilla/)
})

test('va bajo el titular, antes de «Un día, hoy y allá», y no como una tarjeta aparte', () => {
  const i = c.indexOf('className="en-simple"')
  expect(i).toBeGreaterThan(c.indexOf('className="titular"'))
  expect(i).toBeLessThan(c.indexOf('<LineaDia'))
  expect(c).toMatch(/<p className="en-simple" aria-live="polite">/)
})

test('el texto llena su caja: tamaño legible y poco relleno en los bordes', () => {
  const regla = css.match(/\.en-simple \{[^}]*\}/)?.[0] ?? ''
  expect(regla).toContain('font-size: 1.05rem')
  expect(regla).toContain('padding: .6rem .8rem')
  expect(regla).not.toMatch(/max-width/)
})
