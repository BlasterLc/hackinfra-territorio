import { expect, test, vi } from 'vitest'
import worker from '../worker/index'

const pedir = (ruta: string, init?: RequestInit) => worker.fetch(new Request('https://x.test' + ruta, init), {})

test('entorno fuera de la RM o sin coordenadas responde 400', async () => {
  expect((await pedir('/api/entorno?lat=-20&lon=-70')).status).toBe(400)
  expect((await pedir('/api/entorno')).status).toBe(400)
})

test('lugares sin consulta, sin llave y con OpenStreetMap caído devuelve lista vacía', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('sin red') }))
  expect(await (await pedir('/api/lugares?q=')).json()).toEqual({ candidatos: [] })
  expect(await (await pedir('/api/lugares?q=Alameda')).json()).toEqual({ candidatos: [] })
  vi.unstubAllGlobals()
})

test('lugares sin llave de Croma igual encuentra calles en OpenStreetMap', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json([{ name: '', lat: '-33.5123', lon: '-70.6412', address: { road: 'Avenida Santa Rosa', city_district: 'La Granja' } }])))
  const r = await (await pedir('/api/lugares?q=Santa Rosa 1234, La Granja')).json() as { candidatos: { nombre: string }[] }
  expect(r.candidatos.map(c => c.nombre)).toEqual(['Avenida Santa Rosa, La Granja'])
  vi.unstubAllGlobals()
})
