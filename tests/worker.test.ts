import { expect, test } from 'vitest'
import worker from '../worker/index'

const pedir = (ruta: string) => worker.fetch(new Request('https://x.test' + ruta), {})

test('una ruta desconocida responde 404', async () => {
  expect((await pedir('/api/otra')).status).toBe(404)
})
