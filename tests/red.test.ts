import { expect, test } from 'vitest'
import { escenario } from '../lib/calculos'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { prepararRed, viajeRed, type RedCruda } from '../lib/red'
import type { Ficha, Precios, Proyecto } from '../lib/tipos'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import cruda from '../public/data/red.json'

// Dos paraderos a 5,5 km y un solo servicio de un sentido, cada 10 minutos, que tarda 12.
const A = { lat: -33.45, lon: -70.70 }, B = { lat: -33.45, lon: -70.64 }
const mini: RedCruda = { s: [[A.lat, A.lon], [B.lat, B.lon]], p: [['101', 0, 600, [0, 1], [0, 720]]] }

test('suma espera de media frecuencia y tiempo a bordo', () => {
  expect(viajeRed(prepararRed(mini), A, B)).toEqual({ minutos: 17, tramos: ['101'] })
})

test('el Metro agrega el acceso a la estación', () => {
  const metro = prepararRed({ ...mini, p: [['L5', 1, 600, [0, 1], [0, 720]]] })
  expect(viajeRed(metro, A, B)!.minutos).toBe(20)
})

test('el recorrido tiene sentido: sin servicio de vuelta no hay viaje', () => {
  expect(viajeRed(prepararRed(mini), B, A)).toBeNull()
})

test('un tramo corto sin servicio se camina', () => {
  const cerca = { lat: -33.45, lon: -70.685 }
  expect(viajeRed(prepararRed(mini), cerca, A)).toMatchObject({ tramos: [] })
})

test('encadena dos servicios con transbordo', () => {
  const C = { lat: -33.45, lon: -70.58 }
  const red = prepararRed({ s: [...mini.s, [C.lat, C.lon]], p: [...mini.p, ['202', 0, 600, [1, 2], [0, 600]]] })
  expect(viajeRed(red, A, C)).toEqual({ minutos: 32, tramos: ['101', '202'] })
})

const real = prepararRed(cruda as unknown as RedCruda)
const hogar = FAMILIA_EJEMPLO.hogar!, centro = FAMILIA_EJEMPLO.integrantes[0].destino!
const losSuspiros = (proyectos as unknown as Proyecto[]).find(p => p.id === '191199')!

test('con la red de DTPM, Cerro Navia al centro usa Metro y toma cerca de 53 minutos', () => {
  const v = viajeRed(real, hogar, centro)!
  expect(v.minutos).toBeGreaterThanOrEqual(48)
  expect(v.minutos).toBeLessThanOrEqual(58)
  expect(v.tramos).toContain('L5')
})

test('el escenario usa la red para el transporte público y dice los recorridos', () => {
  const e = escenario(FAMILIA_EJEMPLO, losSuspiros, precios as Precios, real)
  const ida = e.eventos.find(x => x.integranteId === 'adulto-1' && x.texto.includes('sale de casa'))!
  expect(ida.tramos!.length).toBeGreaterThan(0)
  expect(ida.texto).toContain(ida.tramos!.join(' → '))
  expect(e.horasMes).toBeLessThan(escenario(FAMILIA_EJEMPLO, losSuspiros, precios as Precios).horasMes!)
})

test('si la red no encuentra recorrido las horas quedan sin dato, no se vuelve a la línea recta', () => {
  const sinServicio = prepararRed({ s: mini.s, p: [] })
  const f: Ficha = { ...FICHA_VACIA, hogar: A, integrantes: [{ ...FAMILIA_EJEMPLO.integrantes[0], destino: B }] }
  const e = escenario(f, { id: 'hoy', entorno: null }, precios as Precios, sinServicio)
  expect(e.horasMes).toBeNull()
  expect(e.costoMoverseMes).toBeNull()
  expect(e.faltan).toContain('transporte público: sin recorrido programado a esa hora')
})

test('si la red resuelve el viaje caminando no se cobra pasaje', () => {
  const cerca = { lat: -33.45, lon: -70.684 }
  const f: Ficha = { ...FICHA_VACIA, hogar: cerca, integrantes: [{ ...FAMILIA_EJEMPLO.integrantes[0], destino: A }] }
  const e = escenario(f, { id: 'hoy', entorno: null }, precios as Precios, prepararRed(mini))
  expect(e.costoMoverseMes).toBe(0)
  expect(e.eventos[0].texto).toContain('a pie')
})
