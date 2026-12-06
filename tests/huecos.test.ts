import { expect, test, vi } from 'vitest'
import { diferenciaAnual, escenario } from '../lib/calculos'
import { entornoDe } from '../lib/cliente'
import { paraderosCerca } from '../lib/croma'
import { recorridosDirectos } from '../lib/directo'
import { FAMILIA_EJEMPLO } from '../lib/ejemplo'
import type { Entorno, Proyecto } from '../lib/tipos'
import fuentes from '../public/data/fuentes.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import worker from '../worker/index'

const lista = proyectos as unknown as Proyecto[]
const P = { lat: -33.7, lon: -70.9 }
const stops = (...s: unknown[]) => vi.fn(async () => Response.json({ data: { stops: s } })) as unknown as typeof fetch
const caido = vi.fn(async () => { throw new Error('red') }) as unknown as typeof fetch
const sinRed: Entorno = { salud: null, colegios1km: null, colegioCercano: null, paradero: null, metro: null, riesgo: null, fueraDeRed: true }

test('sin paradero Red el transporte público es sin dato, en costo y en tiempo', () => {
  const hoy = escenario(FAMILIA_EJEMPLO, { id: 'hoy', entorno: null }, precios)
  const e = escenario(FAMILIA_EJEMPLO, { ...lista[0], entorno: sinRed }, precios)
  expect(e).toMatchObject({ costoMoverseMes: null, horasMes: null, eventos: [] })
  expect(e.faltan).toContain('transporte público: sin paradero Red a 800 m')
  expect(diferenciaAnual(hoy, e)).toBeNull()
})

test('en auto sí se calcula aunque no haya Red', () => {
  const f = { ...FAMILIA_EJEMPLO, integrantes: [{ ...FAMILIA_EJEMPLO.integrantes[0], medio: 'auto' as const }] }
  const e = escenario(f, { ...lista[0], entorno: sinRed }, precios)
  expect(e.costoMoverseMes).toBeGreaterThan(0)
  expect(e.horasMes).toBeGreaterThan(0)
})

test('solo una respuesta vacía marca fuera de Red; una caída no', async () => {
  expect((await paraderosCerca(P, 'k', stops())).fueraDeRed).toBe(true)
  expect((await paraderosCerca(P, 'k', caido)).fueraDeRed).toBeUndefined()
  expect((await paraderosCerca({ lat: -33.68, lon: -71.25 }, 'k', caido)).fueraDeRed).toBe(true)
  const vivo = vi.fn(async () => Response.json({ paradero: null, metro: null, riesgo: [], fueraDeRed: true })) as unknown as typeof fetch
  expect((await entornoDe(P, { salud: [], colegios: [] }, vivo)).fueraDeRed).toBe(true)
})

test('los datos marcan los proyectos sin paradero', () => {
  const marcados = lista.filter(p => p.entorno.fueraDeRed)
  expect(marcados.length).toBeGreaterThan(15)
  expect(marcados.every(p => p.entorno.paradero === null)).toBe(true)
  expect(lista.find(p => p.id === '191199')!.entorno.fueraDeRed).toBeFalsy()
})

test('cada fuente tiene nombre, enlace y fecha de consulta', () => {
  expect(Object.keys(fuentes).sort()).toEqual(['colegios', 'precios', 'proyectos', 'proyectosDs49', 'recorridos', 'requisitos', 'riesgo', 'salud', 'transporte'])
  for (const f of Object.values(fuentes)) {
    expect(f.url).toMatch(/^https:\/\//); expect(f.consultado).toMatch(/^\d{4}-\d{2}-\d{2}$/); expect(f.nombre).toBeTruthy()
  }
})

test('recorridos que pasan cerca de ambos puntos', async () => {
  let n = 0
  const f = vi.fn(async () => Response.json({ data: { stops: n++ === 0
    ? [{ route_codes: ['B18', 'L2'] }, { route_codes: ['J03'] }] : [{ route_codes: ['L2', 'B18', '506'] }] } })) as unknown as typeof fetch
  expect(await recorridosDirectos(P, P, 'k', f)).toEqual(['B18', 'L2'])
  expect(await recorridosDirectos(P, P, 'k', stops())).toEqual([])
  expect(await recorridosDirectos(P, P, 'k', caido)).toBeNull()
  expect(await recorridosDirectos(P, P, undefined, stops())).toBeNull()
})

test('la ruta de recorridos valida los puntos y sin llave es sin dato', async () => {
  const pedir = (q: string) => worker.fetch(new Request('https://x.test/api/directo' + q), {})
  expect((await pedir('?lat=-20&lon=-70&dlat=-33.5&dlon=-70.6')).status).toBe(400)
  expect(await (await pedir('?lat=-33.4&lon=-70.7&dlat=-33.5&dlon=-70.6')).json()).toEqual({ recorridos: null })
})
