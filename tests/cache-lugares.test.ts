import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// La caché guarda 24 h lo que respondió la búsqueda. Si cambia cómo se interpreta una dirección,
// la llave debe cambiar: si no, siguen saliendo respuestas del cálculo anterior (p. ej. una calle de otra región).
test('la llave de caché de /api/lugares lleva versión de la interpretación de direcciones', () => {
  const r = readFileSync('worker/rutas/lugares.ts', 'utf8')
  expect(r).toMatch(/VERSION_BUSQUEDA = 'v2'/)
  expect(r).toContain('`lugares/${VERSION_BUSQUEDA}/${clave}`')
  expect(r).not.toContain('`lugares/${clave}`')
})
