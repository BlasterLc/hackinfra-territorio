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

test('el escenario con cambio de colegio se calcula aparte, con su colegio, sus horas al año y sus horas al mes', () => {
  const o = comparar(FAMILIA_EJEMPLO, ['191127'], datos, null).opciones[0]
  expect(o.supuesto).not.toBeNull()
  expect(o.supuesto!.colegio).toBe(o.proyecto.entorno.colegioCercano!.nombre)
  expect(o.supuesto!.etiquetas).toEqual(['Estudiante 1'])
  // Con cambio: ≈316 h menos al año (lo que mostraba el titular antes de separar los dos casos).
  expect(o.supuesto!.diferencia.horas).toBeGreaterThanOrEqual(-320)
  expect(o.supuesto!.diferencia.horas).toBeLessThanOrEqual(-312)
  expect(o.supuesto!.horasMes).not.toBeNull()
  expect(o.supuesto!.horasMes!).toBeLessThan(o.escenario.horasMes!)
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

test('Comparar muestra el caso sin cambio de colegio como titular y el cambio en una línea secundaria, sin control', () => {
  const c = leer('src/components/comparar/Comparar.tsx')
  expect(c).not.toContain('verCambio')
  expect(c).toContain('const cambio = o.supuesto ? titularAnual(o.supuesto.diferencia) : null')
  expect(c).toContain('se cambia a otro colegio')
  // La línea secundaria lleva la advertencia de matrícula; la nota larga va en «Cómo se calcula».
  expect(c).toContain('no sabemos si hay matrícula')
  expect(c).toContain('notaSupuesto')
  expect(leer('lib/formato.ts')).toContain('no sabemos si hay matrícula')
  // Las horas al año viven solo en el titular: la línea del día no las repite.
  expect(leer('src/components/comparar/LineaDia.tsx')).not.toContain('horas al año')
})

test('las barras suman una tercera, «Allá con cambio de colegio», solo cuando hay ese escenario', async () => {
  const { barrasResultado } = await import('../lib/barras')
  expect(barrasResultado(69.3, 70.7)).toHaveLength(2)
  const b = barrasResultado(69.3, 70.7, 41.2)
  expect(b.map(x => x.etiqueta)).toEqual(['Hoy', 'Allá', 'Allá con cambio'])
  expect(b[1].tono).toBe('pierde')
  expect(b[2].tono).toBe('gana')
  expect(b[2].valor).toBe('41 h al mes')
})

test('la columna de etiquetas de las barras cabe «Allá con cambio» en dos líneas, también en el teléfono', () => {
  const css = leer('src/estilos.css')
  expect(css).toMatch(/\.barra \{ display: grid; grid-template-columns: 5\.5rem /)
  expect(css).toMatch(/@media \(max-width: 40rem\) \{ \.barra \{ grid-template-columns: 5\.5rem /)
})
