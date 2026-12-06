import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const m = readFileSync('src/components/mapa/Mapa.tsx', 'utf8')

test('las líneas del Metro llevan un borde blanco debajo para que se vean sobre el mapa base', () => {
  expect(m).toContain("id: 'metro-lineas-borde'")
  expect(m).toMatch(/poner\('metro-lineas-borde', 'metro'\)/)
})

test('las líneas del Metro existen desde la vista de toda la región, finas y tenues, y se hacen plenas al acercarse', () => {
  expect(m).toMatch(/'line-width': \['interpolate', \['linear'\], \['zoom'\], 8, 2, 11, 4, 14, 6\]/)
})

test('un botón «Ver el Metro» enciende la capa y acerca a Santiago centro, donde el Metro se ve', () => {
  expect(m).toContain('className="ver-metro"')
  expect(m).toContain('Ver el Metro')
  expect(m).toMatch(/const verMetro = \(\) => \{[\s\S]*?encendidas|setEncendidas\(c => \(\{ \.\.\.c, metro: true \}\)\)/)
  expect(m).toMatch(/flyTo\(\{ center: \[-70\.65, -33\.45\], zoom: 12/)
  expect(m).toMatch(/\{capas\?\.metro\?\.lineas\.length \? \(\s*<button type="button" className="ver-metro"/)
  expect(readFileSync('src/estilos.css', 'utf8')).toMatch(/\.ver-metro \{[^}]*min-height: 44px/)
})
