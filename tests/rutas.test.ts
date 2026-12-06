import { expect, test } from 'vitest'
import worker from '../worker/index'

const pedir = (ruta: string, init?: RequestInit) => worker.fetch(new Request('https://x.test' + ruta, init), {})

test('entorno fuera de la RM o sin coordenadas responde 400', async () => {
  expect((await pedir('/api/entorno?lat=-20&lon=-70')).status).toBe(400)
  expect((await pedir('/api/entorno')).status).toBe(400)
})

test('lugares sin consulta o sin llave devuelve lista vacía', async () => {
  expect(await (await pedir('/api/lugares?q=')).json()).toEqual({ candidatos: [] })
  expect(await (await pedir('/api/lugares?q=Alameda')).json()).toEqual({ candidatos: [] })
})
