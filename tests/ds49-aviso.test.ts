import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { AVISO_DS49 } from '../lib/formato'
import { nombresDS49, proyectosVisibles } from '../lib/estado'
import type { Proyecto } from '../lib/tipos'

const leer = (p: string) => readFileSync(p, 'utf8')
const p = (id: string, programa?: 'DS49') => ({ id, nombre: `Proyecto ${id}`, ...(programa ? { programa } : {}) }) as unknown as Proyecto
const lista = [p('a'), p('b', 'DS49'), p('c'), p('d', 'DS49')]

test('por defecto los comités DS49 no aparecen en la lista de proyectos', () => {
  expect(proyectosVisibles(lista, false, []).map(x => x.id)).toEqual(['a', 'c'])
})

test('con el interruptor encendido aparecen todos', () => {
  expect(proyectosVisibles(lista, true, []).map(x => x.id)).toEqual(['a', 'b', 'c', 'd'])
})

test('un DS49 ya elegido no desaparece aunque el interruptor esté apagado', () => {
  expect(proyectosVisibles(lista, false, ['d']).map(x => x.id)).toEqual(['a', 'c', 'd'])
})

test('nombresDS49 devuelve solo los elegidos que son de comité', () => {
  expect(nombresDS49(lista, ['a', 'b', 'd'])).toEqual(['Proyecto b', 'Proyecto d'])
  expect(nombresDS49(lista, ['a', 'c'])).toEqual([])
  expect(nombresDS49(lista, ['no-existe'])).toEqual([])
})

test('el aviso dice que los requisitos son de DS19 y no valen, sin decir «calificas»', () => {
  expect(AVISO_DS49).toContain('comité DS49')
  expect(AVISO_DS49).toContain('DS19')
  expect(AVISO_DS49).toContain('Serviu')
  expect(AVISO_DS49).not.toMatch(/calificas|hay cupo|te alcanza/i)
})

test('Proyectos ofrece el interruptor apagado por defecto y filtra lista, mapa y orden', () => {
  const t = leer('src/components/proyectos/Proyectos.tsx')
  expect(t).toContain('useState(false)')
  expect(t).toContain('Incluir comités DS49')
  expect(t).toContain('proyectosVisibles(')
  // «datos» dentro de la pantalla es la lista filtrada: la original solo se usa para filtrar.
  expect(t).toContain('datos: todos')
  expect(t).toContain('proyectosVisibles(todos.proyectos, conDS49, seleccion)')
})

test('Comparar y Tu ficha muestran el aviso cuando hay un DS49 elegido', () => {
  expect(leer('src/components/comparar/Comparar.tsx')).toMatch(/o\.proyecto\.programa === 'DS49' &&[\s\S]{0,200}AVISO_DS49/)
  expect(leer('src/components/siguiente/QueHago.tsx')).toContain('AVISO_DS49')
  expect(leer('src/App.tsx')).toContain('nombresDS49(')
})
