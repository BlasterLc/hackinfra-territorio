import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { alternarProyecto, cargarFicha, filtrarPorComuna } from '../lib/estado'
import { camara, limites } from '../lib/mapa'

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
