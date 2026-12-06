import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')

test('en el teléfono la barra de pasos es «Paso N de 6» con un menú, no seis botones cortados', () => {
  const t = leer('src/components/comun/Cabecera.tsx')
  expect(t).toContain('aria-expanded')
  expect(t).toMatch(/Paso \{/)
  expect(leer('src/estilos.css')).toMatch(/\.menu-paso/)
})

test('la portada tiene un solo llamado principal y ya no apila tarjetas de pasos ni una banda de cifras', () => {
  const t = leer('src/components/inicio/Inicio.tsx')
  expect(t).toContain('Empezar')
  expect(t).toContain('Ver un ejemplo')
  expect(t).not.toContain('pasitos')
  expect(t).not.toContain('className="banda"')
})

test('la comparación tiene una versión en tarjetas para el teléfono', () => {
  expect(leer('src/components/comparar/Comparar.tsx')).toContain('tabla-movil')
  expect(leer('src/estilos.css')).toMatch(/\.tabla-ancha\s*\{\s*display:\s*none/)
})

test('la lista de proyectos no tiene alto fijo en el teléfono', () => {
  expect(leer('src/estilos.css')).toMatch(/@media \(max-width: 40rem\)[\s\S]*\.lista \{ max-height: none/)
})

test('en «Tu subsidio» el botón para seguir va antes de la lista de requisitos', () => {
  const t = leer('src/components/subsidio/Subsidio.tsx')
  expect(t.indexOf('Seguir con tu vida hoy')).toBeGreaterThan(-1)
  expect(t.indexOf('Seguir con tu vida hoy')).toBeLessThan(t.indexOf('<Requisitos'))
})

test('los menús y campos ocupan todo el ancho en el teléfono', () => {
  expect(leer('src/estilos.css')).toMatch(/@media \(max-width: 40rem\)[\s\S]*\.campo select, \.campo input \{ width: 100%/)
})

test('en el teléfono la lista de proyectos muestra pocos y el botón de comparar queda fijo abajo', () => {
  const t = leer('src/components/proyectos/Proyectos.tsx')
  expect(t).toContain('Ver más proyectos')
  expect(t).toContain('barra-comparar')
  expect(leer('src/estilos.css')).toMatch(/\.barra-comparar \{[^}]*position: sticky/)
})

test('«Tu ficha» muestra primero lo declarado y el QR, y después requisitos y siguientes pasos, también en el teléfono', () => {
  const t = leer('src/components/siguiente/QueHago.tsx')
  expect(t.indexOf('Lo que declaraste')).toBeLessThan(t.indexOf('Tus siguientes pasos'))
  expect(t.indexOf('Lo que declaraste')).toBeLessThan(t.indexOf('<Requisitos'))
  const css = leer('src/estilos.css')
  expect(css).toMatch(/\.ficha-pantalla > div \{ display: contents/)
  for (const [clase, orden] of [['f1', 1], ['f2', 2], ['f3', 3], ['f4', 4]] as const) expect(css).toMatch(new RegExp(`\\.${clase} \\{ order: ${orden}`))
})

test('al elegir cómo contar el caso, las tres opciones son iguales, la elegida queda marcada y se continúa con un botón', () => {
  const t = leer('src/components/inicio/Inicio.tsx')
  expect(t).toContain('role="radiogroup"')
  expect(t).toContain('aria-checked')
  expect(t).toContain('Continuar')
  expect(t).not.toContain('modo principal')
  expect(leer('src/estilos.css')).toMatch(/\.modo\[aria-checked='true'\]/)
})
