import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const pie = readFileSync('src/components/datos/TusDatos.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')

test('el pie cierra todas las pantallas con créditos, aviso de no ser oficial y fuentes, en un solo bloque', () => {
  const i = pie.indexOf('className="pie-franja"')
  expect(i).toBeGreaterThan(pie.indexOf('</details>'))
  const bloque = pie.slice(i, pie.indexOf('</footer>'))
  expect(bloque).toContain('<Logo claro />')
  expect(bloque).toContain('Hack Infra Futuro')
  expect(bloque).toContain('No es una herramienta oficial del Minvu ni del Serviu')
  expect(bloque).toContain('No dice si calificas ni si hay cupo')
  expect(bloque).toContain('Minvu, Minsal, Mineduc y Red Movilidad')
  expect(bloque).toContain('OpenStreetMap')
})

test('no hay dos pies: sigue habiendo un único footer', () => {
  expect(pie.match(/<footer/g)?.length).toBe(1)
})

test('el aviso no nombra programas, ni promete lo que la app no mide, y no se declara «independiente»', () => {
  expect(pie).not.toMatch(/DS ?\d+/)
  expect(pie).not.toMatch(/independiente|oficial del Estado|garantiz|descongestion/i)
})

test('la franja se separa del contenido con una línea y no se imprime', () => {
  expect(css).toMatch(/\.pie-franja \{[^}]*border-top: 1px solid rgba\(255, 255, 255, \.2\)/)
  expect(pie).toContain('<footer className="no-imprimir">')
})
