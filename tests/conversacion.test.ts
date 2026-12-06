import { expect, test } from 'vitest'
import { agregarMensaje, contextoFicha, crearHerramientas, resumenFicha } from '../lib/conversacion'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import type { Ficha } from '../lib/tipos'

function montar(candidatos = [{ nombre: 'Metro Pajaritos', punto: { lat: -33.45, lon: -70.71 } }]) {
  let ficha: Ficha = FICHA_VACIA
  const vistos: string[] = []
  const t = crearHerramientas(() => ficha, f => { ficha = f }, async () => candidatos, c => vistos.push(...c.map(x => x.nombre)))
  return { t, vistos, ficha: () => ficha }
}

test('buscar_lugar muestra las opciones y devuelve nombre, lat y lon al agente', async () => {
  const m = montar()
  expect(JSON.parse(await m.t.buscar_lugar({ texto: 'metro Pajaritos' }))).toEqual({ opciones: [{ nombre: 'Metro Pajaritos', lat: -33.45, lon: -70.71 }] })
  expect(m.vistos).toEqual(['Metro Pajaritos'])
  expect(await montar([]).t.buscar_lugar({ texto: 'zzz' })).toContain('Sin resultados')
})

test('las herramientas seguidas se acumulan en la misma ficha', async () => {
  const m = montar()
  expect(await m.t.agregar_integrante({ rol: 'trabajo' })).toContain('adulto-1')
  await m.t.fijar_lugar({ quien: 'adulto-1', nombre: 'Metro Pajaritos', lat: -33.45, lon: -70.71 })
  await m.t.fijar_gasto({ viviendaActual: 250000 })
  expect(m.ficha().integrantes[0].destinoNombre).toBe('Metro Pajaritos')
  expect(m.ficha().gastos.viviendaActual).toBe(250000)
})

test('un dato inválido no cambia la ficha y el agente recibe el motivo', async () => {
  const m = montar()
  expect(await m.t.fijar_lugar({ quien: 'hogar', nombre: 'Lejos', lat: 4.6, lon: -74 })).toContain('fuera de la Región Metropolitana')
  expect(m.ficha()).toBe(FICHA_VACIA)
})

test('el contexto inicial dice qué ya está anotado, sin montos', () => {
  expect(contextoFicha(FICHA_VACIA)).toBeNull()
  const c = contextoFicha(FAMILIA_EJEMPLO)!
  expect(c).toContain('adulto-1 (trabajo, destino marcado)')
  expect(c).toContain('Casa marcada')
  expect(c).not.toContain('300000')
})

test('el contexto le dice al agente si puede preguntar por la postulación', () => {
  expect(contextoFicha(FICHA_VACIA)).toBeNull()
  expect(contextoFicha(FICHA_VACIA, false)).toBeNull()
  expect(contextoFicha(FICHA_VACIA, true)).toContain('aceptó dictar')
  expect(contextoFicha(FAMILIA_EJEMPLO, false)).toContain('No preguntes ni anotes datos de postulación')
  expect(contextoFicha(FAMILIA_EJEMPLO, true)).not.toContain('No preguntes ni anotes')
})

test('el resumen en pantalla dice sin dato en vez de cero', () => {
  expect(resumenFicha(FICHA_VACIA)).toContainEqual(['Vive en', 'Sin marcar'])
  expect(resumenFicha(FICHA_VACIA)).toContainEqual(['Vivienda al mes', 'Sin dato'])
  expect(resumenFicha(FAMILIA_EJEMPLO)).toContainEqual(['Adulto 1', 'Santiago centro · 08:30 a 18:00 · transporte público'])
})

test('un mensaje escrito que vuelve repetido no se duplica', () => {
  const uno = agregarMensaje([], { de: 'user', texto: 'hola' })
  expect(agregarMensaje(uno, { de: 'user', texto: 'hola' })).toHaveLength(1)
  expect(agregarMensaje(uno, { de: 'ai', texto: 'hola' })).toHaveLength(2)
})
