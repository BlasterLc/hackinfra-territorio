import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { alternarProyecto, cargarFicha, filtrarPorComuna } from '../lib/estado'
import { camara, formas, limites } from '../lib/mapa'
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

const medidas = (anillo: number[][]) => {
  const lons = anillo.map(a => a[0]), lats = anillo.map(a => a[1])
  const c = { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lon: (Math.min(...lons) + Math.max(...lons)) / 2 }
  return {
    ancho: distanciaMetros({ lat: c.lat, lon: Math.min(...lons) }, { lat: c.lat, lon: Math.max(...lons) }),
    fondo: distanciaMetros({ lat: Math.min(...lats), lon: c.lon }, { lat: Math.max(...lats), lon: c.lon }),
  }
}

test('el edificio esquemático es un prisma de 30×16 m con una losa de otro tono encima', () => {
  const p = { lat: -33.37, lon: -70.73 }
  const [cuerpo, techo] = formas([{ tipo: 'edificio', punto: p }]).features
  const anillo = cuerpo.geometry.coordinates[0]
  expect(anillo[0]).toEqual(anillo.at(-1))
  const m = medidas(anillo)
  expect(m.ancho).toBeCloseTo(30, 0)
  expect(m.fondo).toBeCloseTo(16, 0)
  expect(cuerpo.properties.base).toBe(0)
  expect(cuerpo.properties.alto).toBeGreaterThanOrEqual(24)
  expect(cuerpo.properties.alto).toBeLessThanOrEqual(30)
  expect(techo.properties.base).toBe(cuerpo.properties.alto)
  expect(techo.properties.alto).toBeGreaterThan(techo.properties.base)
  expect(techo.properties.color).not.toBe(cuerpo.properties.color)
})

test('la casita es mucho más baja y chica que el edificio, para distinguir «hoy» de «viviría»', () => {
  const p = { lat: -33.37, lon: -70.73 }
  const [e] = formas([{ tipo: 'edificio', punto: p }]).features
  const [c, t] = formas([{ tipo: 'casita', punto: p }]).features
  expect(c.properties.alto).toBeLessThanOrEqual(5)
  expect(t.properties.alto).toBeLessThan(e.properties.alto)
  expect(medidas(c.geometry.coordinates[0]).ancho).toBeLessThan(15)
  expect(formas([{ tipo: 'casita', punto: p }, { tipo: 'edificio', punto: p }]).features).toHaveLength(4)
})
