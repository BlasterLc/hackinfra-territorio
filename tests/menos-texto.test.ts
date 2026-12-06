import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { mejorOpcion } from '../lib/ranking-vista'

const leer = (p: string) => readFileSync(p, 'utf8')
const fila = (id: string, nombre: string, texto: string | null, mejora = true, puesto: number | null = 1) =>
  ({ proyecto: { id, nombre, comuna: 'X' } as never, puesto, detalle: '', cambio: texto ? { texto, mejora } : null })

test('Comparar muestra primero el resultado y deja el barrio, la ruta, la tabla y las fuentes plegados', () => {
  const c = leer('src/components/comparar/Comparar.tsx')
  const iResultado = c.indexOf('<LineaDia')
  const iBarrio = c.indexOf('Ver el barrio')
  const iTabla = c.indexOf('Lado a lado')
  expect(iResultado).toBeGreaterThan(-1)
  expect(iBarrio).toBeGreaterThan(iResultado)
  expect(iTabla).toBeGreaterThan(iBarrio)
  expect(c).toMatch(/<details[^>]*className="tarjeta detalle"/)
  expect(c).toContain('Ver cómo llegaría, la tabla y las fuentes')
  // El mapa solo se monta con el detalle abierto: un mapa dentro de un bloque cerrado queda con tamaño cero.
  expect(c).toMatch(/verBarrio && <VistaBarrio/)
})

test('mejorOpcion nombra el proyecto que más baja el tiempo, sin decir que conviene', () => {
  expect(mejorOpcion([fila('a', 'Alto Sur', '120 h menos al año')])).toBe('Según tu ficha, Alto Sur es el que más baja el tiempo de viaje: 120 h menos al año (estimado).')
  expect(mejorOpcion([fila('a', 'Alto Sur', '30 h más al año', false)])).toBeNull()
  expect(mejorOpcion([fila('a', 'Alto Sur', null)])).toBeNull()
  expect(mejorOpcion([])).toBeNull()
})

test('Proyectos muestra la mejor opción arriba y pliega la nota larga de tiempos', () => {
  const p = leer('src/components/proyectos/Proyectos.tsx')
  expect(p).toContain('mejorOpcion')
  expect(p).toMatch(/<details[^>]*>\s*<summary>Cómo se calculan los tiempos<\/summary>/)
})

test('Tu ficha pliega los avisos informativos y acorta la nota de la hoja', () => {
  const q = leer('src/components/siguiente/QueHago.tsx')
  expect(q).toMatch(/<details[^>]*>\s*<summary>Otros avisos antes de postular<\/summary>/)
  expect(q).toContain('Declarado por ti, sin verificar. El código QR no lleva estos valores.')
  expect(q).not.toContain('Esta hoja se imprime con los valores')
})
