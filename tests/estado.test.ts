import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { alternarProyecto, cargarFicha, filtrarPorComuna } from '../lib/estado'
import { camara, limites, pilar } from '../lib/mapa'
import { distanciaMetros } from '../lib/geo'

test('no permite un cuarto proyecto', () => {
  expect(alternarProyecto(['a', 'b', 'c'], 'd')).toEqual(['a', 'b', 'c'])
})

test('elegir de nuevo un proyecto lo quita', () => {
  expect(alternarProyecto(['a'], 'a')).toEqual([])
})

test.each(['basura', null, '{}', '[]', '{"integrantes":3}'])('ficha guardada ilegible (%s) parte vacía', t => {
  expect(cargarFicha(t)).toEqual(FICHA_VACIA)
})

test('una ficha guardada se recupera', () => {
  expect(cargarFicha(JSON.stringify(FAMILIA_EJEMPLO))).toEqual(FAMILIA_EJEMPLO)
})

test('el filtro por comuna vacío muestra todo', () => {
  const lista = [{ comuna: 'Quilicura' }, { comuna: 'Cerrillos' }]
  expect(filtrarPorComuna(lista, '')).toEqual(lista)
  expect(filtrarPorComuna(lista, 'Cerrillos')).toEqual([{ comuna: 'Cerrillos' }])
})

test('la cámara 3d va inclinada y la 2d plana', () => {
  expect(camara('3d')).toEqual({ pitch: 60, bearing: -20, zoom: 15.6 })
  expect(camara('2d')).toEqual({ pitch: 0, bearing: 0, zoom: 10 })
})

test('los límites del mapa encierran todos los puntos', () => {
  expect(limites([{ lat: -33.37, lon: -70.73 }, { lat: -33.62, lon: -70.68 }]))
    .toEqual([[-70.73, -33.62], [-70.68, -33.37]])
  expect(limites([])).toBeNull()
})

test('en 2D sobre un proyecto se queda a escala de barrio', () => {
  expect(camara('2d', true)).toEqual({ pitch: 0, bearing: 0, zoom: 15 })
})

test('el pilar es un polígono cerrado y pequeño alrededor del punto', () => {
  const p = { lat: -33.37, lon: -70.73 }
  const anillo = pilar(p).geometry.coordinates[0]
  expect(anillo[0]).toEqual(anillo.at(-1))
  for (const [lon, lat] of anillo) expect(distanciaMetros(p, { lat, lon })).toBeCloseTo(15, 0)
})
