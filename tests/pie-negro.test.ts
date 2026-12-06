import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const pie = readFileSync('src/components/datos/TusDatos.tsx', 'utf8')
const cab = readFileSync('src/components/comun/Cabecera.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')
const fav = readFileSync('public/favicon.svg', 'utf8')

test('el pie es una banda negra de lado a lado, con el contenido centrado y alineado al resto', () => {
  expect(css).toMatch(/footer \{[^}]*background: var\(--carbon\)/)
  expect(css).not.toMatch(/footer \{[^}]*max-width: 75rem/)
  expect(css).toMatch(/\.pie-interior \{[^}]*max-width: 75rem[^}]*margin: 0 auto/)
  expect(pie).toContain('<div className="pie-interior">')
})

test('sobre negro el texto, los enlaces y el foco son claros', () => {
  expect(css).toMatch(/footer \{[^}]*color: #cbd5e1/)
  expect(css).toMatch(/footer a \{[^}]*color: #fff/)
  expect(css).toMatch(/footer :focus-visible \{[^}]*outline-color: #fff/)
  expect(css).toMatch(/\.pie-franja \{[^}]*border-top: 1px solid rgba\(255, 255, 255, \.2\)/)
})

test('el logo del pie es la variante clara: arco blanco y cruce oscuro, con ids propios', () => {
  expect(cab).toMatch(/export function Logo\(\{ claro = false \}: \{ claro\?: boolean \}\)/)
  expect(cab).toContain("claro ? '#FFFFFF' : '#0A0A0B'")
  expect(cab).toContain("claro ? '#0A0A0B' : '#FFFFFF'")
  expect(cab).toContain("claro ? 'marca-sol-claro' : 'marca-sol'")
  expect(pie).toContain('<Logo claro />')
  expect(pie.match(/<footer/g)?.length).toBe(1)
})

test('el icono de la pestaña no se invierte: siempre arco negro y cruce blanco, sobre una baldosa clara', () => {
  expect(fav).not.toContain('prefers-color-scheme')
  expect(fav).toMatch(/<rect[^>]*width="64"[^>]*height="64"[^>]*rx="\d+"[^>]*fill="#FFFFFF"/)
  expect(fav).toContain('.arco{fill:#0A0A0B}')
  expect(fav).toContain('.cruce{fill:#FFFFFF}')
})
