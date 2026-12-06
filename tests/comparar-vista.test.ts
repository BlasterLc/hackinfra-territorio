import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { comparar } from '../lib/comparar'
import { entornoBasico } from '../lib/entorno'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { resumenPlantilla } from '../lib/resumen'
import { diferenciaCorta, filasComparacion } from '../lib/tabla'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios }
const casa = { ...entornoBasico(FAMILIA_EJEMPLO.hogar!, datos), paradero: null, metro: null, riesgo: null }
const sinRed = datos.proyectos.filter(p => p.entorno.fueraDeRed)
const tres = [...PROYECTOS_EJEMPLO, sinRed[0].id]
const valores = (filas: ReturnType<typeof filasComparacion>, t: string) => filas.find(f => f.titulo === t)!.valores

test('cada fila de la comparación dice si es dato o estimación', () => {
  const r = comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, datos, casa)
  const tipo = Object.fromEntries(filasComparacion(r.hoy, r.opciones).map(f => [f.titulo, f.tipo]))
  for (const t of ['Moverse al mes', 'Horas al mes viajando', 'Horas al año frente a hoy', 'Total al mes con lo ingresado']) expect(tipo[t]).toBe('estimacion')
  for (const t of ['Vivienda al mes', 'Otros gastos', 'Salud más cercana', 'Colegios a 1 km (gratuitos)', 'Paradero', 'Metro', 'Riesgo en el plan regulador']) expect(tipo[t]).toBe('dato')
})

test('hasta 3 proyectos frente a hoy, con las horas al año pasadas a jornadas', () => {
  const r = comparar(FAMILIA_EJEMPLO, tres, datos, casa)
  const filas = filasComparacion(r.hoy, r.opciones)
  expect(filas.every(f => f.valores.length === 4)).toBe(true)
  const anual = valores(filas, 'Horas al año frente a hoy')
  expect(anual[0]).toBe('Punto de partida')
  expect(anual[1]).toBe('300 h menos · 37 jornadas de 8 h')
  expect(anual[2]).toMatch(/^\d+ h (más|menos) · \d+ jornadas de 8 h$/)
  expect(anual[3]).toBe('Sin dato')
})

test('la diferencia corta no inventa cifras', () => {
  expect(diferenciaCorta(null)).toBe('Sin dato')
  expect(diferenciaCorta({ horas: 0, jornadas: 0, clp: null })).toBe('Igual que hoy')
  expect(diferenciaCorta({ horas: 145, jornadas: 18, clp: null })).toBe('145 h más · 18 jornadas de 8 h')
})

test('los 22 proyectos sin paradero Red muestran «sin dato» en transporte, nunca 0', () => {
  expect(datos.proyectos).toHaveLength(82)
  expect(sinRed).toHaveLength(22)
  const f = { ...FAMILIA_EJEMPLO, viviendaPorProyecto: Object.fromEntries(sinRed.map(p => [p.id, 150000])) }
  for (const p of sinRed) {
    const r = comparar(f, [p.id], datos, casa)
    const filas = filasComparacion(r.hoy, r.opciones)
    expect(valores(filas, 'Moverse al mes')[1]).toBe('Sin dato')
    expect(valores(filas, 'Horas al mes viajando')[1]).toBe('Sin dato')
    expect(valores(filas, 'Horas al año frente a hoy')[1]).toBe('Sin dato')
    expect(valores(filas, 'Paradero')[1]).toBe('Sin paradero Red a 800 m')
    expect(valores(filas, 'Total al mes con lo ingresado')[1]).toBe('No comparable: falta transporte')
    expect(r.opciones[0].frase).toBe('sin dato')
  }
})

test('el resumen de un proyecto sin transporte dice «sin dato» y no pone ceros', () => {
  const r = comparar(FAMILIA_EJEMPLO, [sinRed[0].id], datos, casa)
  const texto = resumenPlantilla(r.hoy, r.opciones[0].escenario)
  expect(texto).toContain(`En ${sinRed[0].nombre}: moverse cuesta sin dato al mes y toma sin dato`)
  expect(texto).not.toMatch(/\$0\b|\b0 horas/)
})

// Las pantallas pueden aclarar que no lo dicen; nunca afirmarlo.
const ACLARACION = /no dice si calificas ni si hay cupo/gi
const PROHIBIDO = /calificas|hay\s+cupo|adjudicad|te\s+alcanza/i
const archivos = (dir: string): string[] => readdirSync(dir, { recursive: true, encoding: 'utf8' })
  .filter(f => /\.(tsx?|css)$/.test(f)).map(f => join(dir, f))

test('ninguna pantalla dice «calificas», «hay cupo» ni «subsidio adjudicado»', () => {
  const textos = [...archivos('src'), ...['pasos', 'requisitos', 'tabla', 'formato', 'ficha-serviu'].map(n => `lib/${n}.ts`)]
  expect(textos.length).toBeGreaterThan(10)
  for (const a of textos) expect(readFileSync(a, 'utf8').replace(ACLARACION, ''), a).not.toMatch(PROHIBIDO)
})
