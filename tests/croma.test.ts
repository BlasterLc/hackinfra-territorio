import { expect, test, vi } from 'vitest'
import { paraderosCerca } from '../lib/croma'
import { buscarLugares, limpiarConsulta } from '../lib/lugares'
import { riesgoEn } from '../lib/riesgo'

const P = { lat: -33.6257, lon: -70.6895 }
const responde = (cuerpo: unknown, status = 200) => vi.fn(async () => Response.json(cuerpo, { status })) as unknown as typeof fetch
const stops = (...s: unknown[]) => responde({ data: { stops: s } })
const caido = vi.fn(async () => { throw new Error('red') }) as unknown as typeof fetch

test('paradero con distancia y recorridos', async () => {
  const f = stops({ name: 'Santa Inés', distance_m: 183, route_codes: ['G32'], latitude: -33.6, longitude: -70.6 })
  expect((await paraderosCerca(P, 'k', f)).paradero).toEqual({ nombre: 'Santa Inés', metros: 183, recorridos: ['G32'] })
})

test.each([['401', responde({}, 401)], ['red caída', caido]])('%s: sin dato', async (_, f) => {
  expect(await paraderosCerca(P, 'k', f)).toEqual({ paradero: null, metro: null })
})

test('sin llave no consulta', async () => {
  const f = stops()
  expect(await paraderosCerca(P, undefined, f)).toEqual({ paradero: null, metro: null })
  expect(f).not.toHaveBeenCalled()
})

test.each([['cerca del metro La Cisterna', 'La Cisterna'], ['Estación Baquedano', 'Baquedano'], ['por Plaza de Maipú', 'Plaza de Maipú'], ['  ', '']])(
  'limpia «%s»', (t, esperado) => { expect(limpiarConsulta(t)).toBe(esperado) })

test('consulta vacía no llama', async () => {
  const f = stops()
  expect(await buscarLugares('', 'k', f)).toEqual([])
  expect(f).not.toHaveBeenCalled()
})

test('máximo 3 candidatos, sin repetir nombre y dentro de la RM', async () => {
  const s = (name: string, latitude = -33.5) => ({ name, latitude, longitude: -70.66 })
  const f = stops(s('A'), s('A'), s('Fuera', -20), s('B'), s('C'), s('D'))
  expect((await buscarLugares('x', 'k', f)).map(c => c.nombre)).toEqual(['A', 'B', 'C'])
  expect(await buscarLugares('x', 'k', caido)).toEqual([])
})

test('riesgo: categorías sin repetir, vacío si no hay zona y null si falla', async () => {
  const f = responde({ features: [{ attributes: { CAT: 'Inundación' } }, { attributes: { CAT: 'Inundación' } }, { attributes: { CAT: ' ' } }] })
  expect(await riesgoEn(P, f)).toEqual(['Inundación'])
  expect(await riesgoEn(P, responde({ features: [] }))).toEqual([])
  expect(await riesgoEn(P, caido)).toBeNull()
  expect(await riesgoEn(P, responde({ error: { code: 400 } }))).toBeNull()
})

test('los andenes de una misma estación cuentan como un solo lugar', async () => {
  const s = (name: string) => ({ name, latitude: -33.53, longitude: -70.66 })
  const f = stops(s('La Cisterna'), s('La Cisterna Dirección Hospital El Pino'), s('La Cisterna Dirección Vespucio Norte'), s('Cisterna Sur'))
  expect((await buscarLugares('La Cisterna', 'k', f)).map(c => c.nombre)).toEqual(['La Cisterna', 'Cisterna Sur'])
})

test('respuesta vacía: sin dato y marcado fuera de Red', async () => {
  expect(await paraderosCerca(P, 'k', stops())).toEqual({ paradero: null, metro: null, fueraDeRed: true })
})
