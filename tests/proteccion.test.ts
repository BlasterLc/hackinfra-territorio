import { afterEach, expect, test, vi } from 'vitest'
import worker from '../worker/index'
import { conCache, permitido, redondear, vaciarMemoria } from '../worker/proteccion'

afterEach(() => { vi.unstubAllGlobals(); vaciarMemoria() })

const caja = () => {
  const m = new Map<string, Response>()
  return { default: { match: async (r: Request) => m.get(r.url)?.clone(), put: async (r: Request, v: Response) => { m.set(r.url, v) } } }
}

test('sin binding no se limita; con binding se respeta el rechazo', async () => {
  const req = new Request('https://x.test/api/voz/sesion', { headers: { 'cf-connecting-ip': '1.2.3.4' } })
  expect(await permitido(undefined, req, '/api/voz/sesion')).toBe(true)
  const claves: string[] = []
  const no = { limit: async ({ key }: { key: string }) => { claves.push(key); return { success: false } } }
  expect(await permitido(no, req, '/api/voz/sesion')).toBe(false)
  expect(claves).toEqual(['/api/voz/sesion:1.2.3.4'])
})

test('si el limitador falla, el servicio sigue', async () => {
  const roto = { limit: async () => { throw new Error('caído') } }
  expect(await permitido(roto, new Request('https://x.test/'), '/api/entorno')).toBe(true)
})

test('una ruta con límite agotado responde 429 y no consulta nada', async () => {
  const fetcher = vi.fn()
  vi.stubGlobal('fetch', fetcher)
  const agotado = { limit: async () => ({ success: false }) }
  const r = await worker.fetch(new Request('https://x.test/api/voz/sesion'), { LIMITE_COSTOSO: agotado, ELEVENLABS_API_KEY: 'k', ELEVENLABS_AGENT_ID: 'a' })
  expect(r.status).toBe(429)
  expect(r.headers.get('Retry-After')).toBe('60')
  expect(fetcher).not.toHaveBeenCalled()
})

test('voz y resumen usan el límite costoso; entorno, el de la API', async () => {
  const usados: string[] = []
  const l = (n: string) => ({ limit: async () => { usados.push(n); return { success: true } } })
  const env = { LIMITE_API: l('api'), LIMITE_COSTOSO: l('costoso') }
  await worker.fetch(new Request('https://x.test/api/voz/sesion'), env)
  await worker.fetch(new Request('https://x.test/api/resumen', { method: 'POST', body: '{}' }), env)
  await worker.fetch(new Request('https://x.test/api/entorno?lat=-20&lon=-70'), env)
  expect(usados).toEqual(['costoso', 'costoso', 'api'])
})

test('la caché devuelve lo guardado y no vuelve a producir', async () => {
  vi.stubGlobal('caches', caja())
  const producir = vi.fn(async () => ({ n: 1 }))
  expect(await conCache('a/1', producir, () => true)).toEqual({ n: 1 })
  expect(await conCache('a/1', producir, () => true)).toEqual({ n: 1 })
  expect(producir).toHaveBeenCalledTimes(1)
})

test('una respuesta degradada no se guarda', async () => {
  vi.stubGlobal('caches', caja())
  const producir = vi.fn(async () => ({ paradero: null, riesgo: null }))
  await conCache('b/1', producir, c => c.riesgo !== null)
  await conCache('b/1', producir, c => c.riesgo !== null)
  expect(producir).toHaveBeenCalledTimes(2)
})

test('sin la Cache API (workers.dev) la memoria de la instancia evita repetir', async () => {
  const producir = vi.fn(async () => 7)
  expect(await conCache('c/1', producir, () => true)).toBe(7)
  expect(await conCache('c/1', producir, () => true)).toBe(7)
  expect(producir).toHaveBeenCalledTimes(1)
})

test('en memoria tampoco se guarda lo degradado ni se pasa de 500 entradas', async () => {
  const mal = vi.fn(async () => null)
  await conCache('d/1', mal, v => v !== null)
  await conCache('d/1', mal, v => v !== null)
  expect(mal).toHaveBeenCalledTimes(2)
  const bien = vi.fn(async () => 1)
  for (let i = 0; i < 501; i++) await conCache(`e/${i}`, bien, () => true)
  await conCache('e/0', bien, () => true) // la más antigua ya se descartó
  expect(bien).toHaveBeenCalledTimes(502)
})

test('las coordenadas se redondean a 4 decimales', () => {
  expect(redondear('-33.42551234')).toBe('-33.4255')
  expect(redondear(null)).toBe('')
  expect(redondear('abc')).toBe('')
})

test('entorno repetido en la misma zona consulta una vez a Croma y Minvu', async () => {
  vi.stubGlobal('caches', caja())
  const fetcher = vi.fn(async (url: string | URL | Request) => String(url).includes('croma')
    ? Response.json({ data: { stops: [{ name: 'P', distance_m: 100, route_codes: ['1'], latitude: 0, longitude: 0 }] } })
    : Response.json({ features: [] }))
  vi.stubGlobal('fetch', fetcher)
  const env = { CROMA_API_KEY: 'k' }
  const a = await worker.fetch(new Request('https://x.test/api/entorno?lat=-33.42551&lon=-70.74402'), env)
  const llamadas = fetcher.mock.calls.length
  const b = await worker.fetch(new Request('https://x.test/api/entorno?lat=-33.42554&lon=-70.74404'), env)
  expect(await b.json()).toEqual(await a.json())
  expect(fetcher.mock.calls.length).toBe(llamadas)
})

test('resumen rechaza cuerpos enormes y JSON ilegible', async () => {
  const post = (body: string) => worker.fetch(new Request('https://x.test/api/resumen', { method: 'POST', body }), {})
  expect((await post('x'.repeat(9000))).status).toBe(413)
  expect((await post('{no es json')).status).toBe(400)
})
