import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')

test('los gastos del hogar son una pregunta base del formulario: no están plegados ni marcados como opcionales', () => {
  const f = leer('src/components/formulario/Formulario.tsx')
  expect(f).not.toContain('Gastos (opcional)')
  expect(f).toContain('Gastos del hogar')
  expect(f).not.toMatch(/<details className="tarjeta">\s*<summary>Gastos/)
})

test('se pregunta por las cuentas con ejemplos concretos, no por «otros gastos»', () => {
  const f = leer('src/components/formulario/Formulario.tsx')
  expect(f).toContain('Cuentas y otros gastos del hogar, al mes ($)')
  for (const cuenta of ['luz', 'agua', 'gas', 'internet']) expect(f).toContain(cuenta)
  expect(f).not.toContain('Otros gastos del hogar')
})

test('el resumen de la conversación y la tabla usan el mismo nombre', () => {
  expect(leer('lib/conversacion.ts')).toContain("'Cuentas y otros gastos'")
  expect(leer('lib/tabla.ts')).toContain("'Cuentas y otros gastos'")
})
