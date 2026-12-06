import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')

test('Tu subsidio ya no pregunta por el dictado: solo una línea que explica qué vale para cada paso', () => {
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).not.toContain('CONSENTIMIENTOS')
  expect(s).not.toContain('type="checkbox"')
  expect(s).not.toContain('onDictado')
  expect(s).not.toContain('Mejor uso el formulario')
  expect(s).toContain('El subsidio, en cambio, se completa aquí, en un formulario.')
  expect(s).toContain("modo !== 'formulario'")
})

test('el dictado se pregunta en Tu vida hoy, antes de empezar, y solo si ya aceptó usar sus datos', () => {
  const c = leer('src/components/voz/Conversacion.tsx')
  expect(c).toContain('CONSENTIMIENTOS.dictado')
  expect(c).toMatch(/consentido && !conectado && puedeDictar/)
  expect(c).toMatch(/<label className="casilla"><input type="checkbox" checked=\{dictado\} onChange=\{e => onDictado\(e\.target\.checked\)\}/)
  // La casilla parte sin marcar y no bloquea empezar: el botón de empezar no depende de ella.
  expect(c).not.toMatch(/disabled=\{[^}]*dictado/)
})

test('App entrega el dictado a la conversación y ya no a Tu subsidio', () => {
  const app = leer('src/App.tsx')
  const subsidio = app.slice(app.indexOf('<Subsidio'), app.indexOf('/>', app.indexOf('<Subsidio')))
  expect(subsidio).not.toContain('onDictado')
  const conv = app.slice(app.indexOf('<Conversacion'), app.indexOf('/>', app.indexOf('<Conversacion')))
  expect(conv).toContain('puedeDictar={!!consentimiento.postulacion}')
  expect(conv).toContain("onDictado={si => (si ? consentir('dictado') : retirarConsentimiento('dictado'))}")
})
