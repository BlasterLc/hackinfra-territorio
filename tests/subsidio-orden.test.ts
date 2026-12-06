import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const sub = readFileSync('src/components/subsidio/Subsidio.tsx', 'utf8')
const prog = readFileSync('src/components/subsidio/Programas.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')

test('el botón para seguir va al final, después de los resultados por programa', () => {
  expect(sub.indexOf('<Programas')).toBeGreaterThan(0)
  expect(sub.indexOf('Seguir con tu vida hoy')).toBeGreaterThan(sub.indexOf('<Programas'))
})

test('hay un solo botón para seguir: el DS19 no repite uno oscuro dentro de su tarjeta', () => {
  expect(prog).not.toContain('Ver cómo sería tu vida en un proyecto DS19')
  expect(prog).not.toContain('onSeguir')
  expect(sub.match(/className="principal ancho"/g)?.length).toBe(1)
})

test('las tarjetas de programa no llevan el borde superior oscuro que las hace parecer botones', () => {
  const regla = css.match(/\.programa \{[^}]*\}/)?.[0] ?? ''
  expect(regla).not.toContain('border-top')
})

test('la lista de requisitos dentro de la tarjeta del DS19 no repite el borde oscuro ni un título de tarjeta aparte', () => {
  expect(css).toMatch(/\.programa \.tarjeta\.documento \{[^}]*border-top: 1px solid var\(--linea\)/)
  expect(css).toMatch(/\.programa \.tarjeta\.documento h2 \{[^}]*font-size: 1rem/)
})
