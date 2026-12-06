import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import type { Proyecto } from '../lib/tipos'
import proyectos from '../public/data/proyectos.json'

test('la familia de ejemplo y sus proyectos existen', () => {
  expect(FAMILIA_EJEMPLO.integrantes).toHaveLength(2)
  const ids = (proyectos as unknown as Proyecto[]).map(p => p.id)
  for (const id of PROYECTOS_EJEMPLO) expect(ids).toContain(id)
})

test('la ficha vacía no inventa datos', () => {
  expect(FICHA_VACIA.hogar).toBeNull()
  expect(FICHA_VACIA.integrantes).toEqual([])
  expect(FICHA_VACIA.gastos).toEqual({ viviendaActual: null, otros: null, rendimientoKmL: null })
})
