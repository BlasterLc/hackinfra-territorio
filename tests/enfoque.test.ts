import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { PASO_DEL_EJEMPLO, PASOS_FLUJO } from '../lib/estado'

test('el recorrido va del subsidio a la proyección de vida y termina en la ficha para el Serviu', () => {
  expect(PASOS_FLUJO.map(([id]) => id)).toEqual(['subsidio', 'ficha', 'proyectos', 'comparar', 'siguiente', 'perfil'])
  expect(PASOS_FLUJO.map(([, nombre]) => nombre)).toEqual(['Tu subsidio', 'Tu vida hoy', 'Proyectos', 'Comparar', 'Tu ficha', 'Mi perfil'])
})

test('la familia de ejemplo parte en «Comparar»: el jurado ve el resultado primero', () => {
  expect(PASO_DEL_EJEMPLO).toBe('comparar')
})

test('los datos de postulación ya no se piden dentro del formulario de vida', () => {
  expect(readFileSync('src/components/formulario/Formulario.tsx', 'utf8')).not.toContain('Postulacion')
})

test('la portada habla de cómo cambia tu día y de la ficha, sin nombrar programas', () => {
  const t = readFileSync('src/components/inicio/Inicio.tsx', 'utf8')
  expect(t).toContain('<h1>Con tu subsidio, <em>un día distinto</em> en cada proyecto</h1>')
  // Corto y afirmativo: sin órdenes. «tu» se permite (decisión del 6-dic al abrir la app a más programas); no hay verbos en segunda persona.
  const h1 = t.match(/<h1>(.*?)<\/h1>/)![1].replace(/<\/?em>/g, '')
  expect(h1.length).toBeLessThanOrEqual(60)
  expect(h1).not.toMatch(/\b(mira|elige|deja)\b/i)
  // La frase de abajo habla de programas, en plural, no de «el programa».
  expect(t).toContain('a qué programas podrías postular según lo que declaras')
  expect(t).not.toContain('qué pide el programa')
  expect(t).not.toContain('Encuentra el subsidio')
  expect(t).not.toContain('¿Cómo cambiaría')
  // El programa (DS19, DS49) se explica en el pitch, no en la landing.
  expect(t).not.toMatch(/DS ?\d+/)
})

