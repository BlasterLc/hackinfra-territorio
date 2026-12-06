import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('el favicon existe, está enlazado y no se invierte en pestañas oscuras (baldosa clara, como la cabecera)', () => {
  expect(readFileSync('index.html', 'utf8')).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg"')
  const svg = readFileSync('public/favicon.svg', 'utf8')
  expect(svg).not.toContain('prefers-color-scheme')
  expect(svg).toContain('#FF5A2E')
})

test('la cabecera usa la marca del arco y conserva el nombre', () => {
  const c = readFileSync('src/components/comun/Cabecera.tsx', 'utf8')
  expect(c).toContain('M8 58V30a16 16 0 0 1 32 0V58Z')
  expect(c).toContain('Llave en mano')
})

test('la cabecera lleva solo el nombre, sin bajada', () => {
  const c = readFileSync('src/components/comun/Cabecera.tsx', 'utf8')
  expect(c).toContain('Llave en mano')
  expect(c).not.toContain('logo-sub')
  expect(c).not.toContain('Dónde usar tu subsidio')
})
