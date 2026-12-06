import { expect, test } from 'vitest'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

test('proyectos DS19 completos, únicos y dentro de la RM', () => {
  expect(proyectos.length).toBeGreaterThanOrEqual(180)
  const ids = proyectos.map(p => p.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids).toEqual(expect.arrayContaining(['191127', '191199']))
  for (const { punto } of [...proyectos, ...salud, ...colegios]) {
    expect(punto.lat).toBeGreaterThan(-34.3); expect(punto.lat).toBeLessThan(-32.9)
    expect(punto.lon).toBeGreaterThan(-71.7); expect(punto.lon).toBeLessThan(-69.8)
  }
})

test('cada proyecto trae salud y colegios', () => {
  for (const p of proyectos) {
    expect(p.entorno.salud).not.toBeNull()
    expect(p.entorno.colegioCercano).not.toBeNull()
  }
})

test('colegios sin datos personales', () => {
  expect(colegios.length).toBeGreaterThan(3000)
  const t = JSON.stringify(colegios)
  expect(t).not.toContain('MRUN')
  expect(t).not.toMatch(/rut_/i)
})

test('precios con valor y fuente', () => {
  expect(precios.bencinaClpL).toBeGreaterThan(800)
  expect(precios.tarifaClp).toBe(795)
  expect(precios.fuentes.length).toBeGreaterThan(0)
})
