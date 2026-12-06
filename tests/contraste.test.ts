import { expect, test } from 'vitest'
import { contrasteVentanilla } from '../lib/contraste'
import { FAMILIA_EJEMPLO } from '../lib/ejemplo'
import { evaluarRequisitos } from '../lib/requisitos'

test('cuenta cada estado y separa lo que falta aclarar', () => {
  const c = contrasteVentanilla([
    { corto: 'a', estado: 'cumple' }, { corto: 'b', estado: 'cumple' }, { corto: 'c', estado: 'revisar' },
    { corto: 'd', estado: 'no_cumple' }, { corto: 'e', estado: 'falta_dato' },
  ])
  expect(c).toEqual({ total: 5, declarados: 4, cumple: 2, porRevisar: 1, noCumple: 1, porAclarar: ['e'] })
})

test('una lista vacía no inventa nada', () => {
  expect(contrasteVentanilla([])).toEqual({ total: 0, declarados: 0, cumple: 0, porRevisar: 0, noCumple: 0, porAclarar: [] })
})

test('con la familia de ejemplo los números cuadran con los requisitos reales', () => {
  const lista = evaluarRequisitos(FAMILIA_EJEMPLO)
  const c = contrasteVentanilla(lista)
  expect(c.total).toBe(lista.length)
  expect(c.cumple + c.porRevisar + c.noCumple + c.porAclarar.length).toBe(c.total)
})
