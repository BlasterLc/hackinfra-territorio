import { expect, test } from 'vitest'
import { metroDe, capaPuntos } from '../lib/metro'
import type { RedCruda } from '../lib/red'
import cruda from '../public/data/red.json'

// Tres paraderos de la L1 (uno repetido en el otro andén, a 20 m), un bus y una línea con dos variantes de largo distinto.
const mini: RedCruda = {
  s: [[-33.45, -70.70], [-33.45, -70.68], [-33.4501, -70.6801], [-33.45, -70.66], [-33.40, -70.60]],
  p: [
    ['L1', 1, 300, [0, 1, 3], [0, 100, 200]],
    ['L1', 1, 300, [3, 2, 0], [0, 100, 200]],
    ['L1', 1, 300, [1, 3], [0, 100]],
    ['101', 0, 600, [0, 4], [0, 300]],
  ],
}

test('solo entran las líneas de Metro, unidas estación con estación y sin atajos', () => {
  const m = metroDe(mini)
  expect(m.lineas.map(l => l.id)).toEqual(['L1'])
  // 0–1, 1–3 y el expreso 0–3 que se descarta por ser atajo.
  expect(m.lineas[0].segmentos).toHaveLength(2)
  expect(m.lineas[0].color).toMatch(/^#[0-9a-f]{6}$/i)
})

test('los dos andenes de una estación cuentan como una sola', () => {
  const m = metroDe(mini)
  expect(m.estaciones).toHaveLength(3)
  expect(m.estaciones.every(e => e.linea === 'L1')).toBe(true)
})

test('con la red real salen las siete líneas de Metro y un número razonable de estaciones', () => {
  const m = metroDe(cruda as RedCruda)
  expect(m.lineas.map(l => l.id).sort()).toEqual(['L1', 'L2', 'L3', 'L4', 'L4A', 'L5', 'L6'])
  expect(m.estaciones.length).toBeGreaterThan(100)
  expect(m.estaciones.length).toBeLessThan(160)
})

test('capaPuntos arma un GeoJSON de puntos con las propiedades dadas', () => {
  const g = capaPuntos([{ lat: -33.4, lon: -70.6, nombre: 'Uno' }, { lat: -33.5, lon: -70.7, nombre: 'Dos' }])
  expect(g.features).toHaveLength(2)
  expect(g.features[0].geometry.coordinates).toEqual([-70.6, -33.4])
  expect(g.features[0].properties).toEqual({ nombre: 'Uno' })
})
