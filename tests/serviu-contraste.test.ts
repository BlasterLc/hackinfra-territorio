import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// La tarjeta no debe prometer más de lo que sabemos: sin porcentajes ni «reducimos».
const src = readFileSync('src/components/serviu/Serviu.tsx', 'utf8')
test('la tarjeta aclara que es lo declarado y no mide consultas reales', () => {
  expect(src).toContain('no está verificado')
  expect(src).toContain('no mide cuántas consultas')
})
test('la tarjeta no inventa cifras de reducción', () => {
  const tarjeta = src.slice(src.indexOf('className="tarjeta contraste"'), src.indexOf('<Requisitos'))
  expect(tarjeta).not.toMatch(/%|reducim|descongestion/i)
})
