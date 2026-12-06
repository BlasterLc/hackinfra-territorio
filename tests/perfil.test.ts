import { expect, test } from 'vitest'
import { cargarSeleccion } from '../lib/estado'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { esEjemplo, estaVacia, resumenRequisitos } from '../lib/perfil'
import { evaluarRequisitos } from '../lib/requisitos'

test('los proyectos elegidos se recuperan al recargar, con máximo 3', () => {
  expect(cargarSeleccion('["a","b"]')).toEqual(['a', 'b'])
  expect(cargarSeleccion('["a","b","c","d"]')).toEqual(['a', 'b', 'c'])
  expect(cargarSeleccion('["a",5,null,"a"]')).toEqual(['a'])
  for (const malo of [null, 'no es json', '{"a":1}']) expect(cargarSeleccion(malo)).toEqual([])
})

test('una ficha sin nada anotado está vacía; con cualquier dato, no', () => {
  expect(estaVacia(FICHA_VACIA)).toBe(true)
  expect(estaVacia({ ...FICHA_VACIA, gastos: { ...FICHA_VACIA.gastos, otros: 0 } })).toBe(false)
  expect(estaVacia({ ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, subsidioSinAplicar: false } })).toBe(false)
  expect(estaVacia(FAMILIA_EJEMPLO)).toBe(false)
})

test('la familia de ejemplo se reconoce aunque venga de lo guardado; si se cambia, ya es propia', () => {
  expect(esEjemplo(JSON.parse(JSON.stringify(FAMILIA_EJEMPLO)))).toBe(true)
  expect(esEjemplo({ ...FAMILIA_EJEMPLO, hogarNombre: 'Otro' })).toBe(false)
})

test('el resumen de requisitos cuenta por estado y no da veredicto', () => {
  expect(resumenRequisitos(evaluarRequisitos(FICHA_VACIA))).toBe('3 con dato faltante · 3 por revisar')
  const r = evaluarRequisitos({ ...FICHA_VACIA, postulacion: { tramoRSH: 40, ahorroUF: 10, subsidioSinAplicar: false } })
  expect(resumenRequisitos(r)).toMatch(/1 cumple según lo declarado/)
  expect(resumenRequisitos(r)).toMatch(/1 no cumple/)
})
