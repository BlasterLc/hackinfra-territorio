import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { aceptar, cargarConsentimiento, conConsentimiento, retirar, SIN_CONSENTIMIENTO, VERSION_TEXTO } from '../lib/consentimiento'
import { crearHerramientas } from '../lib/conversacion'
import { FICHA_VACIA } from '../lib/ejemplo'
import { CONSENTIMIENTOS, TUS_DATOS } from '../lib/textos-datos'
import type { Ficha } from '../lib/tipos'

const ahora = new Date('2026-12-06T10:00:00Z')
const conDatos: Ficha = { ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, tramoRSH: 40, ahorroUF: 12, tipoSubsidio: 'ds1-t1' } }

test('cada consentimiento se acepta y se retira por separado, con fecha', () => {
  const c = aceptar(SIN_CONSENTIMIENTO, 'qr', ahora)
  expect(c).toEqual({ v: VERSION_TEXTO, postulacion: null, qr: '2026-12-06T10:00:00.000Z', voz: null, dictado: null })
  expect(retirar(c, 'qr').qr).toBeNull()
})

test('lo guardado ilegible, o de otra versión del texto, no vale como consentimiento', () => {
  expect(cargarConsentimiento(null)).toEqual(SIN_CONSENTIMIENTO)
  expect(cargarConsentimiento('basura')).toEqual(SIN_CONSENTIMIENTO)
  const guardado = JSON.stringify(aceptar(SIN_CONSENTIMIENTO, 'voz', ahora))
  expect(cargarConsentimiento(guardado).voz).not.toBeNull()
  expect(cargarConsentimiento(guardado.replace(`"v":${VERSION_TEXTO}`, '"v":0'))).toEqual(SIN_CONSENTIMIENTO)
})

test('sin consentimiento de postulación, los datos guardados no se usan', () => {
  expect(conConsentimiento(conDatos, SIN_CONSENTIMIENTO).postulacion).toEqual(FICHA_VACIA.postulacion)
  expect(conConsentimiento(conDatos, aceptar(SIN_CONSENTIMIENTO, 'postulacion', ahora))).toBe(conDatos)
})

test('el agente solo anota datos de postulación si la persona aceptó dictarlos', async () => {
  let ficha: Ficha = FICHA_VACIA
  let dictado = false
  const t = crearHerramientas(() => ficha, f => { ficha = f }, async () => [], () => {}, () => dictado)
  expect(await t.fijar_postulacion({ tramoRSH: 60 })).toContain('no aceptó')
  expect(ficha).toBe(FICHA_VACIA)
  dictado = true
  await t.fijar_postulacion({ tramoRSH: 60, cedulaVigente: true, tipoSubsidio: 'ds49-individual' })
  expect(ficha.postulacion).toMatchObject({ tramoRSH: 60, cedulaVigente: true, tipoSubsidio: 'ds49-individual' })
})

test('el dictado es un consentimiento aparte, con su texto sobre ElevenLabs y los 30 días', () => {
  expect(aceptar(SIN_CONSENTIMIENTO, 'dictado', ahora).dictado).not.toBeNull()
  const t = CONSENTIMIENTOS.dictado
  expect(t.resumen.join(' ')).toContain('ElevenLabs')
  expect([...t.resumen, ...t.detalle].join(' ')).toContain('30 días')
  expect(t.casilla).toMatch(/dictar/)
  const salen = TUS_DATOS.find(s => s.titulo === 'Qué sale de tu equipo')!.puntos.join(' ')
  expect(salen).toMatch(/salvo que aceptes dictarlos/)
})

test('los textos dicen a dónde va cada cosa, sin prometer de más', () => {
  expect(CONSENTIMIENTOS.voz.resumen.join(' ')).toContain('ElevenLabs')
  expect(CONSENTIMIENTOS.voz.resumen.join(' ')).not.toMatch(/solo en el formulario/)
  expect(CONSENTIMIENTOS.qr.resumen.join(' ')).toMatch(/No llevan montos, ubicaciones ni horarios/)
  expect(CONSENTIMIENTOS.qr.resumen.join(' ')).toContain('Quien lo escanee verá este resumen')
  const salen = TUS_DATOS.find(s => s.titulo === 'Qué sale de tu equipo')!.puntos.join(' ')
  for (const tercero of ['Cloudflare', 'Croma', 'Minvu', 'OpenFreeMap', 'Velum', 'ElevenLabs']) expect(salen).toContain(tercero)
  const todo = JSON.stringify([CONSENTIMIENTOS, TUS_DATOS])
  expect(todo).not.toMatch(/Google|movilidad reducida/)
})

test('las tipografías vienen de nuestro propio sitio, no de Google', () => {
  expect(readFileSync('index.html', 'utf8')).not.toMatch(/googleapis|gstatic/)
})
