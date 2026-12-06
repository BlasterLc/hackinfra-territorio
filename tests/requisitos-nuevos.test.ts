import { expect, test } from 'vitest'
import { FICHA_VACIA } from '../lib/ejemplo'
import { valoresDeclarados } from '../lib/pasos'
import { CATALOGO_REQUISITOS, evaluarRequisitos } from '../lib/requisitos'
import type { Ficha } from '../lib/tipos'

const con = (p: Partial<Ficha['postulacion']>): Ficha => ({ ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, ...p } })
const estado = (f: Ficha, id: string) => evaluarRequisitos(f).find(r => r.id === id)?.estado

test.each([
  ['ds49-individual', 'revisar'], ['ds1-t1', 'revisar'], ['ninguno', 'no_cumple'], ['ds1-t2', 'revisar'], ['otro', 'revisar'],
] as const)('hasta 50%, subsidio %s → %s en la ruta de vulnerables', (tipo, e) => {
  expect(estado(con({ tramoRSH: 40, tipoSubsidio: tipo }), 'via-vulnerable')).toBe(e)
})

test('sin tipo de subsidio se sigue usando la pregunta anterior', () => {
  expect(estado(con({ tramoRSH: 40, subsidioSinAplicar: true }), 'via-vulnerable')).toBe('revisar')
})

test('el ahorro actual debe ser igual o mayor al acreditado, y solo importa con subsidio', () => {
  const base = { tramoRSH: 40, tipoSubsidio: 'ds49-individual' as const }
  expect(estado(con({ ...base, ahorroUF: 20, ahorroAcreditadoUF: 20 }), 'ahorro-acreditado')).toBe('cumple')
  expect(estado(con({ ...base, ahorroUF: 19, ahorroAcreditadoUF: 20 }), 'ahorro-acreditado')).toBe('no_cumple')
  expect(estado(con({ ...base, ahorroUF: 19 }), 'ahorro-acreditado')).toBe('falta_dato')
  expect(estado(con({ tramoRSH: 60, tipoSubsidio: 'ninguno' }), 'ahorro-acreditado')).toBeUndefined()
})

test.each([[false, 'cumple'], [true, 'no_cumple'], [null, 'falta_dato']] as const)('dueño de vivienda %s → %s', (v, e) => {
  expect(estado(con({ duenoVivienda: v }), 'no-propiedad')).toBe(e)
})

test('haber usado un subsidio antes importa en sectores medios, no hasta 50%', () => {
  expect(estado(con({ tramoRSH: 70, subsidioAntes: true }), 'subsidio-antes')).toBe('no_cumple')
  expect(estado(con({ tramoRSH: 70, subsidioAntes: false }), 'subsidio-antes')).toBe('cumple')
  expect(estado(con({ tramoRSH: 40, subsidioAntes: true }), 'subsidio-antes')).toBeUndefined()
})

test('cédula vigente y ClaveÚnica: sin ClaveÚnica hay apoyo presencial, no es incumplir', () => {
  expect(estado(con({ cedulaVigente: true }), 'documento')).toBe('cumple')
  expect(estado(con({ cedulaVigente: false }), 'documento')).toBe('no_cumple')
  expect(estado(con({}), 'documento')).toBe('falta_dato')
  expect(estado(con({ tramoRSH: 40, claveUnica: false }), 'claveunica')).toBe('revisar')
  expect(estado(con({ tramoRSH: 40, claveUnica: true }), 'claveunica')).toBe('cumple')
  expect(estado(con({ tramoRSH: 70 }), 'claveunica')).toBeUndefined()
})

test('Minvu Conecta: sin inscripción se revisa, porque los llamados DS19 no la mencionan', () => {
  expect(estado(con({ minvuConecta: true }), 'minvu-conecta')).toBe('cumple')
  expect(estado(con({ minvuConecta: false }), 'minvu-conecta')).toBe('revisar')
  expect(estado(con({}), 'minvu-conecta')).toBe('falta_dato')
})

test('todo requisito evaluado tiene su texto en el catálogo, para que /serviu lo muestre', () => {
  const todas = [FICHA_VACIA, con({ tramoRSH: 40, tipoSubsidio: 'ds1-t1', ahorroAcreditadoUF: 5 }), con({ tramoRSH: 70, subsidioAntes: false })]
  for (const f of todas) for (const r of evaluarRequisitos(f)) expect(CATALOGO_REQUISITOS[r.id]?.texto).toBe(r.texto)
  for (const c of Object.values(CATALOGO_REQUISITOS)) expect(c.fuenteUrl).toMatch(/^https:\/\//)
})

test('la hoja con valores dice sin dato y marca lo declarado', () => {
  const v = valoresDeclarados(con({ tramoRSH: 40, ahorroUF: 12.5, tipoSubsidio: 'ds49-individual', duenoVivienda: false, claveUnica: true }))
  expect(v).toContainEqual(['Tramo del Registro Social de Hogares', '40%'])
  expect(v).toContainEqual(['Ahorro actual', '12,5 UF'])
  expect(v).toContainEqual(['Subsidio previo', 'DS49 individual'])
  expect(v).toContainEqual(['Dueño de una vivienda', 'No'])
  expect(v).toContainEqual(['Tiene ClaveÚnica', 'Sí'])
  expect(v).toContainEqual(['Cédula vigente', 'Sin dato'])
})
