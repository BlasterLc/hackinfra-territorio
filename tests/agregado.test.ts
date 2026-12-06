import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { FAMILIAS_TIPO, mediana, origenesPorComuna, resumir } from '../lib/agregado'
import type { Proyecto } from '../lib/tipos'

const p = (id: string, comuna: string, lat: number, lon: number): Proyecto =>
  ({ id, nombre: `P${id}`, comuna, punto: { lat, lon }, anio: 2024, estadoObra: 'Sin inicio', viviendas: 100, tipoVivienda: 'x', entorno: {} as never })

test('mediana de cantidades pares e impares', () => {
  expect(mediana([3, 1, 2])).toBe(2)
  expect(mediana([4, 1, 2, 3])).toBe(2.5)
  expect(mediana([])).toBeNull()
})

test('el origen de cada comuna es el promedio de sus proyectos', () => {
  const o = origenesPorComuna([p('1', 'A', -33, -70), p('2', 'A', -35, -72), p('3', 'B', -34, -71)])
  expect(o).toEqual([{ comuna: 'A', punto: { lat: -34, lon: -71 } }, { comuna: 'B', punto: { lat: -34, lon: -71 } }])
})

test('resumir: por proyecto, la mediana de horas al año y el porcentaje de combinaciones que ahorran', () => {
  const r = resumir([
    { origen: 'A', proyecto: '1', horasAnio: -100 }, { origen: 'B', proyecto: '1', horasAnio: -50 }, { origen: 'C', proyecto: '1', horasAnio: 30 },
    { origen: 'A', proyecto: '2', horasAnio: 200 }, { origen: 'B', proyecto: '2', horasAnio: 100 },
  ], [p('1', 'X', 0, 0), p('2', 'Y', 0, 0)])
  expect(r.proyectos.map(x => x.id)).toEqual(['1', '2'])           // el que más ahorra, primero
  expect(r.proyectos[0]).toMatchObject({ medianaHoras: -50, pctAhorra: 67, n: 3 })
  expect(r.proyectos[1]).toMatchObject({ medianaHoras: 150, pctAhorra: 0, n: 2 })
  expect(r.global).toEqual({ pares: 5, pctAhorra: 40, medianaHoras: 30 })
})

test('las dos familias tipo son ficticias, solo adultos, con destino de trabajo fijo', () => {
  expect(FAMILIAS_TIPO.length).toBe(2)
  for (const f of FAMILIAS_TIPO) {
    const ficha = f.ficha({ lat: -33.5, lon: -70.7 }, 'Origen')
    expect(ficha.integrantes.every(i => i.rol === 'trabajo' && i.destino !== null)).toBe(true)
  }
})

test('el archivo generado cubre los proyectos DS19 y declara sus límites', () => {
  expect(existsSync('public/data/agregado.json')).toBe(true)
  const a = JSON.parse(readFileSync('public/data/agregado.json', 'utf8'))
  const ds19 = (JSON.parse(readFileSync('public/data/proyectos.json', 'utf8')) as Proyecto[]).filter(x => x.programa !== 'DS49')
  expect(a.proyectos.length + a.sinDato).toBe(ds19.length)
  expect(a.sinDato).toBeGreaterThan(0)   // los proyectos sin datos de transporte se cuentan, no se esconden
  expect(a.global.pares).toBeGreaterThan(1000)
  expect(a.global.pctAhorra).toBeGreaterThan(0)
  expect(a.global.pctAhorra).toBeLessThan(100)
  expect(a.familias.length).toBe(2)
  expect(a.origenes).toBeGreaterThan(20)
})
