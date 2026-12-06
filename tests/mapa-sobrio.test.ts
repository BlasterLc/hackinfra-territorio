import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const m = readFileSync('src/components/mapa/Mapa.tsx', 'utf8')
const p = readFileSync('src/components/proyectos/Proyectos.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')

test('a zoom regional los marcadores son más chicos y con borde fino; los elegidos siguen grandes', () => {
  expect(m).toMatch(/toggleAttribute\('data-lejos', [a-z.]+getZoom\(\) < 12\)/)
  expect(m).toMatch(/\.on\('zoom'/)
  const regla = css.match(/\.mapa-caja\[data-lejos\] \.marca:not\(\.elegida\) \{[^}]*\}/)?.[0] ?? ''
  expect(regla).toContain('width: 14px')
  expect(regla).toContain('height: 14px')
  expect(regla).toContain('border-width: 2px')
})

test('colegios y salud aparecen desde el zoom 13, más chicos y más tenues', () => {
  expect(m).toMatch(/id: k, type: 'circle', source: k, minzoom: 13/)
  expect(m).toMatch(/'circle-radius': \['interpolate', \['linear'\], \['zoom'\], 13, 2, 16, 4\]/)
  expect(m).toContain("'circle-opacity': 0.6")
  expect(m).toContain('Colegios y salud aparecen al acercarte')
})

test('la leyenda son chips con texto, no un párrafo; el color nunca es la única señal', () => {
  expect(p).toContain('className="leyenda-chips"')
  for (const t of ['Baja tu viaje', 'Lo sube', 'Sin estimación', 'Elegido']) expect(p).toContain(t)
  expect(p).not.toContain('Verde azulado: baja tu tiempo de viaje')
  expect(p).not.toMatch(/Ámbar|Naranja|Carbón/)
  expect(css).toMatch(/\.leyenda\.mejora \{/)
  expect(css).toMatch(/\.leyenda\.peor \{/)
})

test('el Metro es más fino y tenue en la vista regional y pleno al acercarse', () => {
  expect(m).toMatch(/'line-width': \['interpolate', \['linear'\], \['zoom'\], 8, 2, 11, 4, 14, 6\]/)
  expect(m).toMatch(/'line-opacity': \['interpolate', \['linear'\], \['zoom'\], 8, 0\.55, 12, 1\]/)
})
