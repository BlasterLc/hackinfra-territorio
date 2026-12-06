import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { comparar } from '../lib/comparar'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { prepararRed } from '../lib/red'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import cruda from '../public/data/red.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios, red: prepararRed(cruda as never) }
const leer = (p: string) => readFileSync(p, 'utf8')

test('el titular (diferencia anual) no depende de que el estudiante se cambie de colegio', () => {
  const o = comparar(FAMILIA_EJEMPLO, ['191127'], datos, null).opciones[0]
  // Con los datos reales de la red: el adulto ahorra ≈24 h al año, pero el estudiante, sin cambiar de colegio, viaja ≈40 h más.
  expect(o.diferencia).not.toBeNull()
  expect(o.diferencia!.horas).toBeGreaterThanOrEqual(12)
  expect(o.diferencia!.horas).toBeLessThanOrEqual(20)
})

test('el supuesto de cambio de colegio se informa aparte, con su colegio y las horas que ahorraría', () => {
  const o = comparar(FAMILIA_EJEMPLO, ['191127'], datos, null).opciones[0]
  expect(o.supuesto).not.toBeNull()
  expect(o.supuesto!.colegio).toBe(o.proyecto.entorno.colegioCercano!.nombre)
  expect(o.supuesto!.etiquetas).toEqual(['Estudiante 1'])
  // Con cambio: ≈316 h menos al año en total (lo que mostraba el titular antes); el cambio solo aporta la diferencia.
  expect(o.diferencia!.horas - o.supuesto!.horasExtra).toBeGreaterThanOrEqual(-320)
  expect(o.diferencia!.horas - o.supuesto!.horasExtra).toBeLessThanOrEqual(-312)
  expect(o.supuesto!.horasExtra).toBeGreaterThan(320)
})

test('la ficha original no se modifica al calcular el escenario sin supuesto', () => {
  const antes = JSON.stringify(FAMILIA_EJEMPLO)
  comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, datos, null)
  expect(JSON.stringify(FAMILIA_EJEMPLO)).toBe(antes)
  expect(FAMILIA_EJEMPLO.integrantes.find(i => i.id === 'estudiante-1')!.puedeCambiarColegio).toBe(true)
})

test('sin estudiante que pueda cambiarse no hay supuesto', () => {
  const sin = { ...FAMILIA_EJEMPLO, integrantes: FAMILIA_EJEMPLO.integrantes.map(i => ({ ...i, puedeCambiarColegio: false })) }
  for (const o of comparar(sin, PROYECTOS_EJEMPLO, datos, null).opciones) expect(o.supuesto).toBeNull()
  const soloAdulto = { ...FAMILIA_EJEMPLO, integrantes: FAMILIA_EJEMPLO.integrantes.filter(i => i.rol === 'trabajo') }
  for (const o of comparar(soloAdulto, PROYECTOS_EJEMPLO, datos, null).opciones) expect(o.supuesto).toBeNull()
})

test('la suma de horas al año por persona coincide con el titular', () => {
  const o = comparar(FAMILIA_EJEMPLO, ['191127'], datos, null).opciones[0]
  const suma = o.personas.reduce((s, p) => s + (p.horasAnio ?? 0), 0)
  expect(Math.abs(suma - o.diferencia!.horas)).toBeLessThanOrEqual(1)
  expect(o.personas.map(p => p.etiqueta)).toEqual(['Adulto 1', 'Estudiante 1'])
})

test('Comparar muestra la línea del supuesto, con el mismo peso que «Estimado», y marca el cambio por persona', () => {
  const c = leer('src/components/comparar/Comparar.tsx')
  expect(c).toContain('frasesSupuesto(o.supuesto.etiquetas, o.supuesto.colegio, o.supuesto.horasExtra)')
  expect(c).toMatch(/o\.supuesto &&/)
  expect(leer('lib/formato.ts')).toContain('Es un supuesto: no sabemos si hay matrícula.')
  const l = leer('src/components/comparar/LineaDia.tsx')
  expect(l).toContain('horas al año')
  expect(l).toContain('supuesto')
})

test('la línea del supuesto dice más o menos según el signo y nombra el colegio', async () => {
  const { frasesSupuesto } = await import('../lib/formato')
  expect(frasesSupuesto(['Estudiante 1'], 'ESCUELA X', 332)).toBe('Y 332 horas menos si Estudiante 1 se cambia a ESCUELA X. Es un supuesto: no sabemos si hay matrícula.')
  expect(frasesSupuesto(['Estudiante 1'], 'ESCUELA X', -10)).toContain('Y 10 horas más si')
})
