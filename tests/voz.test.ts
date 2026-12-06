import { expect, test } from 'vitest'
import worker from '../worker/index'

test('sin llaves la voz responde 503', async () => {
  expect((await worker.fetch(new Request('https://x.test/api/voz/sesion'), {})).status).toBe(503)
})
