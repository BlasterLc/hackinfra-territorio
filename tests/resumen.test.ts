import { expect, test, vi } from 'vitest'
import { cifrasValidas, frasesValidas, redactar, resumenPlantilla } from '../lib/resumen'
import type { Escenario } from '../lib/tipos'
import worker from '../worker/index'

const e = (p: Partial<Escenario>): Escenario => ({ id: 'x', nombre: 'Hoy', costoMoverseMes: 30000, viviendaMes: null, totalMes: 30000, kmSemana: 1, horasMes: 20, eventos: [], entorno: null, faltan: [], ...p })
const env = { VELUM_API_KEY: 'k', VELUM_BASE_URL: 'https://m.test/v1', VELUM_MODEL: 'm' }
const modelo = (content: string) => vi.fn(async () => Response.json({ choices: [{ message: { content } }] })) as unknown as typeof fetch

test('la plantilla nunca cambia sin dato por cero', () => {
  const t = resumenPlantilla(e({}), e({ nombre: 'P', costoMoverseMes: null }))
  expect(t).toContain('sin dato'); expect(t).not.toMatch(/\$0\b/)
})
test('cifras y frases', () => {
  expect(cifrasValidas('gastas 500', 'gastas 300')).toBe(false)
  expect(cifrasValidas('gastas 300', 'son 300 y 20')).toBe(true)
  expect(frasesValidas('Sí, CALIFICAS')).toBe(false); expect(frasesValidas('hay  cupo')).toBe(false); expect(frasesValidas('gastas 300')).toBe(true)
})
test('usa el modelo solo si respeta cifras y frases', async () => {
  expect(await redactar('Gastas 300.', env, modelo('Tu gasto es 300.'))).toEqual({ texto: 'Tu gasto es 300.', origen: 'modelo' })
  for (const malo of ['Gastas 999.', 'Calificas con 300.', ''])
    expect((await redactar('Gastas 300.', env, modelo(malo))).origen).toBe('plantilla')
  expect((await redactar('Gastas 300.', {}, modelo('x'))).origen).toBe('plantilla')
})
test('la ruta sin llave responde con plantilla y rechaza cuerpos inválidos', async () => {
  const pedir = (body: string) => worker.fetch(new Request('https://x.test/api/resumen', { method: 'POST', body }), {})
  expect((await (await pedir(JSON.stringify({ hoy: e({}), otro: e({ nombre: 'P' }) }))).json() as { origen: string }).origen).toBe('plantilla')
  expect((await pedir('basura')).status).toBe(400)
  expect((await pedir('{"hoy":1}')).status).toBe(400)
})
