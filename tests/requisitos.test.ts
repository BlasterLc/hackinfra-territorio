import { expect, test } from 'vitest'
import { FICHA_VACIA } from '../lib/ejemplo'
import { AVISO_PRIORIDAD, evaluarRequisitos } from '../lib/requisitos'
import type { Ficha } from '../lib/tipos'

const con = (p: Partial<Ficha['postulacion']>): Ficha => ({ ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, ...p } })
const estado = (f: Ficha, id: string) => evaluarRequisitos(f).find(r => r.id === id)?.estado

test('sin datos nada se cumple y todo trae fuente', () => {
  const r = evaluarRequisitos(FICHA_VACIA)
  expect(r.some(x => x.estado === 'cumple')).toBe(false)
  for (const x of r) { expect(x.fuenteUrl).toMatch(/^https:\/\//); expect(x.texto.toLowerCase()).not.toContain('calificas') }
  expect(AVISO_PRIORIDAD.fuenteUrl).toMatch(/^https:\/\//)
})

test.each([[50, 'cumple'], [90, 'cumple'], [91, 'revisar'], [null, 'falta_dato']] as const)(
  'tramo %s → %s', (t, e) => { expect(estado(con({ tramoRSH: t }), 'rsh')).toBe(e) })

test('con hasta 50% se necesita un subsidio sin aplicar', () => {
  expect(estado(con({ tramoRSH: 50, subsidioSinAplicar: false }), 'via-vulnerable')).toBe('no_cumple')
  expect(estado(con({ tramoRSH: 50, subsidioSinAplicar: true }), 'via-vulnerable')).toBe('revisar')
  expect(estado(con({ tramoRSH: 50 }), 'via-vulnerable')).toBe('falta_dato')
  expect(estado(con({ tramoRSH: 51 }), 'via-vulnerable')).toBeUndefined()
})

test.each([[49.9, 'no_cumple'], [50, 'revisar'], [99, 'revisar'], [100, 'cumple'], [null, 'falta_dato']] as const)(
  'ahorro %s UF en sectores medios → %s', (a, e) => {
    expect(estado(con({ tramoRSH: 60, ahorroUF: a, subsidioSinAplicar: false }), 'ahorro')).toBe(e)
  })

test('con subsidio sin aplicar o tramo hasta 50% el ahorro se revisa', () => {
  expect(estado(con({ tramoRSH: 60, ahorroUF: 0, subsidioSinAplicar: true }), 'ahorro')).toBe('revisar')
  expect(estado(con({ tramoRSH: 40, ahorroUF: 0 }), 'ahorro')).toBe('revisar')
})

import { A_COMPROBAR, DOCUMENTOS, ETIQUETA_ESTADO } from '../lib/requisitos'

test('documentos y datos a comprobar traen fuente y nunca dicen «calificas»', () => {
  for (const x of [...DOCUMENTOS, ...A_COMPROBAR]) { expect(x.fuenteUrl).toMatch(/^https:\/\//); expect(x.texto.toLowerCase()).not.toContain('calificas') }
  expect(Object.keys(ETIQUETA_ESTADO).sort()).toEqual(['cumple', 'falta_dato', 'no_cumple', 'revisar'])
})
