import { expect, test } from 'vitest'
import { diferenciaAnual, escenario, salidaPara } from '../lib/calculos'
import { FICHA_VACIA } from '../lib/ejemplo'
import { distanciaMetros, trayecto } from '../lib/geo'
import type { Entorno, Ficha, Integrante, Precios, Proyecto } from '../lib/tipos'

const A = { lat: -33.45, lon: -70.65 }, B = { lat: -33.46, lon: -70.65 }, C = { lat: -33.455, lon: -70.65 }
const base: Integrante = { id: 'a', etiqueta: 'Adulto 1', rol: 'trabajo', destino: B, destinoNombre: null, diasSemana: 5, medio: 'auto', horaEntrada: '08:00', horaSalida: '18:00', puedeCambiarColegio: false }
const f1: Ficha = { ...FICHA_VACIA, hogar: A, integrantes: [base], gastos: { viviendaActual: null, otros: null, rendimientoKmL: 12 } }
const f1t: Ficha = { ...f1, integrantes: [{ ...base, medio: 'transporte' }] }
const precios: Precios = { bencinaClpL: 1500, tarifaClp: 800, fecha: '2026-12-05', fuentes: [] }
const hoy = { id: 'hoy' as const, entorno: null }
const entorno: Entorno = { salud: null, colegios1km: null, colegioCercano: { nombre: 'X', pago: 'GRATUITO', punto: C, metros: 1 }, paradero: null, metro: null, riesgo: null }
const proyecto: Proyecto = { id: 'p', nombre: 'P', comuna: 'Q', punto: A, anio: 2025, estadoObra: 'Sin inicio', viviendas: 1, tipoVivienda: 'Departamento', entorno }

test('distancia y trayectos', () => {
  expect(distanciaMetros(A, B)).toBeCloseTo(1111.95, 0)
  expect(trayecto(A, B, 'auto').km).toBeCloseTo(1.4455, 3)
  expect(trayecto(A, B, 'transporte').minutos).toBeCloseTo(15.42, 1)
  expect(trayecto(A, C, 'auto')).toMatchObject({ modo: 'pie' })
  expect(trayecto(A, C, 'auto').minutos).toBeCloseTo(9.64, 1)
})

test('hora de salida, también cruzando medianoche', () => {
  expect(salidaPara('08:00', 15.42)).toBe('07:44')
  expect(salidaPara('00:10', 30)).toBe('23:40')
})

test('escenario en auto', () => {
  const e = escenario(f1, hoy, precios)
  expect(e.costoMoverseMes).toBeCloseTo(7824, -1)
  expect(e.kmSemana).toBeCloseTo(14.455, 2)
  expect(e.eventos).toHaveLength(2)
})

test('escenario en transporte', () => {
  const t = escenario(f1t, hoy, precios)
  expect(t.costoMoverseMes).toBeCloseTo(34640, -1)
  expect(t.horasMes).toBeCloseTo(11.13, 1)
})

test('estudiantes pagan su tarifa cuando existe', () => {
  const f = { ...f1t, integrantes: [{ ...f1t.integrantes[0], rol: 'estudio' as const }] }
  expect(escenario(f, hoy, { ...precios, tarifaEstudianteClp: 200 }).costoMoverseMes).toBeCloseTo(8660, -1)
})

test('sin tarifa no hay costo, nunca 0', () => {
  const e = escenario(f1t, hoy, { ...precios, tarifaClp: null })
  expect(e.costoMoverseMes).toBeNull()
  expect(e.faltan).toContain('tarifa de transporte')
})

test('ficha vacía', () => {
  const v = escenario(FICHA_VACIA, hoy, precios)
  expect(v).toMatchObject({ costoMoverseMes: null, horasMes: null, totalMes: null })
  expect(v.faltan).toContain('integrantes con destino')
})

test('un integrante sin destino no se suma y se nombra', () => {
  const f = { ...f1, integrantes: [base, { ...base, id: 'b', etiqueta: 'Adulto 2', destino: null }] }
  const e = escenario(f, hoy, precios)
  expect(e.costoMoverseMes).toBeCloseTo(7824, -1)
  expect(e.faltan).toContain('destino de Adulto 2')
})

test('el estudiante que puede cambiarse usa el colegio cercano solo en el proyecto', () => {
  const f = { ...f1, integrantes: [{ ...base, rol: 'estudio' as const, puedeCambiarColegio: true }] }
  expect(escenario(f, proyecto, precios).kmSemana).toBeCloseTo(7.23, 1)
  expect(escenario(f, hoy, precios).kmSemana).toBeCloseTo(14.455, 2)
})

test('el total suma solo lo que tiene dato', () => {
  const f = { ...f1, viviendaPorProyecto: { p: 100000 }, integrantes: [] }
  const e = escenario(f, proyecto, precios)
  expect(e.totalMes).toBe(100000)
  expect(e.faltan).toContain('otros gastos')
})

test('diferencia anual en horas y jornadas', () => {
  const t = escenario(f1t, hoy, precios)
  expect(diferenciaAnual({ ...t, horasMes: 10 }, { ...t, horasMes: 24.4333 })).toMatchObject({ horas: 160, jornadas: 20 })
  expect(diferenciaAnual({ ...t, horasMes: null }, t)).toBeNull()
})
