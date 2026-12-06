import { expect, test, vi } from 'vitest'
import { COMUNAS_RM_LISTA, interpretarDireccion } from '../lib/direcciones'
import { COMUNAS_RM } from '../lib/formato'
import { buscarEnOsm } from '../lib/osm'

const responde = (cuerpo: unknown) => vi.fn(async () => Response.json(cuerpo)) as unknown as typeof fetch
const consultas = (f: typeof fetch) => (f as unknown as ReturnType<typeof vi.fn>).mock.calls.map(c => new URL(c[0] as string).searchParams.get('q'))

test('la lista tiene las 52 comunas de la RM, sin repetir', () => {
  expect(COMUNAS_RM_LISTA).toHaveLength(COMUNAS_RM)
  expect(new Set(COMUNAS_RM_LISTA).size).toBe(COMUNAS_RM)
})

// Así se dicta una dirección: sin comas, con «número», con «calle», con esquinas.
test.each([
  ['Avenida Matta 1234 Santiago', ['Avenida Matta'], 'Santiago'],
  ['Avenida Matta número 1234 Santiago', ['Avenida Matta'], 'Santiago'],
  ['calle Los Olmos número 456 Puente Alto', ['Los Olmos'], 'Puente Alto'],
  ['Los Leones #456, Providencia', ['Los Leones'], 'Providencia'],
  ['Av. Santa Rosa 1234, La Granja', ['Av. Santa Rosa'], 'La Granja'],
  ['santa rosa 1234 la granja', ['santa rosa'], 'La Granja'],
  ['Los Leones 100 estacion central', ['Los Leones'], 'Estación Central'],
  ['avenida matta esquina santa rosa', ['avenida matta', 'santa rosa'], null],
  ['Matta y Santa Rosa, Santiago', ['Matta', 'Santa Rosa'], 'Santiago'],
  ['Avenida Matta con Santa Rosa', ['Avenida Matta', 'Santa Rosa'], null],
  ['Pasaje 5 1234 Maipú', ['Pasaje 5'], 'Maipú'],
])('«%s»', (q, calles, comuna) => { expect(interpretarDireccion(q)).toEqual({ calles, comuna }) })

test.each([
  ['Avenida 5 de Abril, Estación Central', ['Avenida 5 de Abril'], 'Estación Central'],
  ['Calle 21 de Mayo', ['Calle 21 de Mayo'], null],
  ['Avenida Maipú', ['Avenida Maipú'], null],     // una calle con nombre de comuna no es la comuna
  ['Metro San Miguel', ['Metro San Miguel'], null],
])('no rompe nombres que llevan números o comunas: «%s»', (q, calles, comuna) => { expect(interpretarDireccion(q)).toEqual({ calles, comuna }) })

test('a Nominatim llega «calle, comuna», sin «calle», sin «número» y sin cifra de la casa', async () => {
  const f = responde([])
  await buscarEnOsm('calle Los Olmos número 456 Puente Alto', f)
  expect(consultas(f)).toEqual(['Los Olmos, Puente Alto'])
})

test('con una esquina se consulta cada calle y se juntan los candidatos', async () => {
  const item = (road: string) => ({ lat: '-33.46', lon: '-70.65', address: { road, city_district: 'Santiago', state: 'Región Metropolitana de Santiago' } })
  const f = vi.fn(async (u: string) => Response.json(new URL(u).searchParams.get('q')!.startsWith('Matta') ? [item('Avenida Matta')] : [item('Avenida Santa Rosa')])) as unknown as typeof fetch
  const r = await buscarEnOsm('Matta y Santa Rosa, Santiago', f)
  expect(consultas(f)).toEqual(['Matta, Santiago', 'Santa Rosa, Santiago'])
  expect(r.map(c => c.nombre)).toEqual(['Avenida Matta, Santiago', 'Avenida Santa Rosa, Santiago'])
})

test('un resultado de otra región no entra, aunque caiga dentro del rectángulo de la RM', async () => {
  const f = responde([
    { name: 'Santa Rosa', lat: '-33.05', lon: '-71.44', address: { city_district: 'Quilpué', state: 'Región de Valparaíso' } },
    { name: 'Santa Rosa', lat: '-33.5', lon: '-70.64', address: { city_district: 'La Granja', state: 'Región Metropolitana de Santiago' } },
  ])
  expect((await buscarEnOsm('Santa Rosa', f)).map(c => c.nombre)).toEqual(['Santa Rosa, La Granja'])
})

test('si dijo la comuna, solo entran resultados de esa comuna; si no hay ninguno, queda vacío en vez de ubicar mal', async () => {
  const f = responde([
    { name: 'Santa Rosa', lat: '-33.6', lon: '-70.7', address: { city_district: 'Melipilla', state: 'Región Metropolitana de Santiago' } },
    { name: 'Santa Rosa', lat: '-33.5', lon: '-70.64', address: { city_district: 'La Granja', state: 'Región Metropolitana de Santiago' } },
  ])
  expect((await buscarEnOsm('Santa Rosa 1234 La Granja', f)).map(c => c.nombre)).toEqual(['Santa Rosa, La Granja'])
  expect(await buscarEnOsm('Santa Rosa 1234 Puente Alto', f)).toEqual([])
})
