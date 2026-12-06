import { expect, test } from 'vitest'
import worker from '../worker/index'

const pedir = (ruta: string) => worker.fetch(new Request('https://x.test' + ruta), {})

test.each(['/api/entorno', '/api/lugares', '/api/voz/sesion', '/api/resumen'])(
  '%s existe y avisa que está pendiente', async ruta => {
    expect((await pedir(ruta)).status).toBe(501)
  })

test('una ruta desconocida responde 404', async () => {
  expect((await pedir('/api/otra')).status).toBe(404)
})
