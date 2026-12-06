import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')

test('las capas se abren y cierran con un botón accesible; en el teléfono parten cerradas', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).toContain('className="capas-boton"')
  expect(m).toContain('aria-expanded={abiertas}')
  expect(m).toContain('aria-controls="lista-capas"')
  expect(m).toContain('id="lista-capas"')
  expect(m).toMatch(/useState\(\(\) => typeof matchMedia === 'function' && matchMedia\('\(min-width: 41rem\)'\)\.matches\)/)
  expect(m).toMatch(/\{abiertas && \(\s*<fieldset className="capas"/)
})

test('el botón y el recuadro comparten una caja posicionada, con botón de 44 px, y el recuadro ya no flota solo', () => {
  const c = leer('src/estilos.css')
  expect(c).toMatch(/\.capas-caja \{[^}]*position: absolute/)
  expect(c).toMatch(/\.capas-boton \{[^}]*min-height: 44px/)
  expect(c).not.toMatch(/\.capas \{[^}]*position: absolute/)
})
