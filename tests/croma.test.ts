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

const parada = (name: string, latitude: number, extra: object = {}) => ({ name, latitude, longitude: -70.72, ...extra })
const porTipo = (estaciones: unknown[] | null, todas: unknown[]) => vi.fn(async (_url: unknown, init: RequestInit) => {
  const esEstacion = (JSON.parse(String(init.body)) as { kind?: string }).kind === 'station'
  if (esEstacion && !estaciones) return Response.json({}, { status: 500 })
  return Response.json({ data: { stops: esEstacion ? estaciones : todas } })
}) as unknown as typeof fetch

test('la estación de Metro va primero y sus andenes no se repiten', async () => {
  const f = porTipo([parada('San Pablo', -33.4449, { kind: 'station', systems: ['metro'] })],
    [parada('Almirante Barroso / esq. San Pablo', -33.43), parada('San Pablo Dirección Los Dominicos', -33.4449)])
  expect((await buscarLugares('metro San Pablo', 'k', f)).map(c => c.nombre))
    .toEqual(['Metro San Pablo', 'Almirante Barroso / esq. San Pablo'])
})

test('no ofrece un andén que solo coincide en su dirección', async () => {
  const f = porTipo([], [parada('Alcántara Dirección San Pablo', -33.4154), parada('Avenida San Pablo / esq. Casilda', -33.44)])
  expect((await buscarLugares('san pablo', 'k', f)).map(c => c.nombre)).toEqual(['Avenida San Pablo / esq. Casilda'])
})

test('si falla la búsqueda de estaciones, quedan los paraderos', async () => {
  const f = porTipo(null, [parada('Plaza Italia', -33.43)])
  expect((await buscarLugares('Plaza Italia', 'k', f)).map(c => c.nombre)).toEqual(['Plaza Italia'])
})
