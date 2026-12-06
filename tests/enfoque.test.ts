import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { PASO_DEL_EJEMPLO, PASOS_FLUJO } from '../lib/estado'

test('el recorrido va de subsidio y ficha a la proyección de vida', () => {
  expect(PASOS_FLUJO.map(([id]) => id)).toEqual(['subsidio', 'siguiente', 'ficha', 'proyectos', 'comparar', 'perfil'])
  expect(PASOS_FLUJO.map(([, nombre]) => nombre)).toEqual(['Tu subsidio', 'Tu ficha', 'Tu vida hoy', 'Proyectos', 'Comparar', 'Mi perfil'])
})

test('la familia de ejemplo parte en «Tu subsidio», no en la comparación', () => {
  expect(PASO_DEL_EJEMPLO).toBe('subsidio')
})

test('los datos de postulación ya no se piden dentro del formulario de vida', () => {
  expect(readFileSync('src/components/formulario/Formulario.tsx', 'utf8')).not.toContain('Postulacion')
})

test('la portada habla del subsidio y la ficha antes que de la comparación', () => {
  const t = readFileSync('src/components/inicio/Inicio.tsx', 'utf8')
  expect(t).toContain('Encuentra el subsidio')
  expect(t).not.toContain('¿Cómo cambiaría')
})

test('voz y chat avisan que se usan en «Tu vida hoy», y «Tu subsidio» recuerda la elección', () => {
  const inicio = readFileSync('src/components/inicio/Inicio.tsx', 'utf8')
  expect(inicio).toMatch(/Hablando[\s\S]*Tu vida hoy/)
  expect(inicio).toMatch(/Chateando[\s\S]*Tu vida hoy/)
  const subsidio = readFileSync('src/components/subsidio/Subsidio.tsx', 'utf8')
  expect(subsidio).toContain("modo !== 'formulario'")
  expect(subsidio).toContain('seguimos')
})
