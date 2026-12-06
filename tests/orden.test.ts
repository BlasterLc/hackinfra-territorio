import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { ordenarProyectos } from '../lib/orden'
import type { Entorno, Ficha, Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

const SIN: Entorno = { salud: null, colegios1km: null, colegioCercano: null, paradero: null, metro: null, riesgo: null }
const proyecto = (id: string, lon: number, entorno: Partial<Entorno> = {}): Proyecto =>
  ({ id, nombre: id, comuna: 'X', punto: { lat: -33.45, lon }, anio: 2025, estadoObra: 'x', viviendas: 1, tipoVivienda: 'x', entorno: { ...SIN, ...entorno } })
const con = (medio: 'auto' | 'transporte'): Ficha => ({ ...FICHA_VACIA, hogar: { lat: -33.45, lon: -70.75 },
  integrantes: [{ ...FAMILIA_EJEMPLO.integrantes[0], medio, destino: { lat: -33.45, lon: -70.65 } }] })
const datos = (ps: Proyecto[], p: Partial<Precios> = {}) => ({ proyectos: ps, precios: { ...(precios as Precios), ...p }, salud: [], colegios: [] })
const ids = (r: { proyecto: Proyecto }[]) => r.map(x => x.proyecto.id)

test('ordena de menos a más horas de viaje', () => {
  const r = ordenarProyectos(con('transporte'), datos([proyecto('lejos', -70.80), proyecto('cerca', -70.66), proyecto('medio', -70.70)]), null, 'horas')
  expect(ids(r.puestos)).toEqual(['cerca', 'medio', 'lejos'])
  expect(r.sinDato).toEqual([])
})

test('sin paradero Red queda aparte, nunca primero como si fuera cero', () => {
  const r = ordenarProyectos(con('transporte'), datos([proyecto('fuera', -70.67, { fueraDeRed: true }), proyecto('lejos', -70.80)]), null, 'horas')
  expect(ids(r.puestos)).toEqual(['lejos'])
  expect(ids(r.sinDato)).toEqual(['fuera'])
})

test('por costo: sin precio de bencina no se ordena a nadie', () => {
  const r = ordenarProyectos(con('auto'), datos([proyecto('a', -70.66)], { bencinaClpL: null }), null, 'costo')
  expect(r.puestos).toEqual([])
  expect(ids(r.sinDato)).toEqual(['a'])
})

test('a igual costo desempata el tiempo', () => {
  const r = ordenarProyectos(con('transporte'), datos([proyecto('lejos', -70.80), proyecto('cerca', -70.67)]), null, 'costo')
  expect(r.puestos[0].escenario.costoMoverseMes).toBe(r.puestos[1].escenario.costoMoverseMes)
  expect(ids(r.puestos)).toEqual(['cerca', 'lejos'])
})

test('sin casa marcada todos quedan sin dato', () => {
  const r = ordenarProyectos(FICHA_VACIA, datos([proyecto('a', -70.66)]), null, 'horas')
  expect(r.puestos).toEqual([])
})

test('la familia de ejemplo ordena todos los proyectos reales', () => {
  const reales = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios }
  const r = ordenarProyectos(FAMILIA_EJEMPLO, reales, null, 'horas')
  expect(r.puestos.length + r.sinDato.length).toBe(proyectos.length)
  expect(r.sinDato.filter(x => x.proyecto.programa !== 'DS49')).toHaveLength(22)  // los DS19 sin dato no cambian al sumar la capa DS49
  const horas = r.puestos.map(x => x.escenario.horasMes!)
  expect(horas).toEqual([...horas].sort((a, b) => a - b))
  expect(r.puestos[0].diferencia).not.toBeNull()
})
