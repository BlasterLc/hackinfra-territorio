import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { URL_MINVU_CONECTA, pasosSiguientes } from '../lib/pasos'
import { evaluarRequisitos } from '../lib/requisitos'
import { FAMILIA_EJEMPLO } from '../lib/ejemplo'

const leer = (p: string) => readFileSync(p, 'utf8')

test('el primer paso es Minvu Conecta, con su enlace, y queda hecho solo si la familia dijo que sí', () => {
  for (const [valor, hecho] of [[true, true], [false, false], [null, false], [undefined, false]] as const) {
    const p = pasosSiguientes(valor)[0]
    expect(p.titulo).toContain('Minvu Conecta')
    expect(p.url).toBe(URL_MINVU_CONECTA)
    expect(p.hecho).toBe(hecho)
  }
})

test('los otros pasos no se marcan solos', () => {
  expect(pasosSiguientes(true).slice(1).every(p => !p.hecho)).toBe(true)
})

test('marcar «ya me inscribí» cambia el requisito de Minvu Conecta, que es lo que viaja en el QR', () => {
  const sin = { ...FAMILIA_EJEMPLO, postulacion: { ...FAMILIA_EJEMPLO.postulacion, minvuConecta: false } }
  const con = { ...sin, postulacion: { ...sin.postulacion, minvuConecta: true } }
  const estado = (f: typeof sin) => evaluarRequisitos(f).find(r => r.id === 'minvu-conecta')!.estado
  expect(estado(sin)).toBe('revisar')
  expect(estado(con)).toBe('cumple')
})

test('la pregunta de «Tu subsidio» lleva el enlace a Minvu Conecta, solo en esa pregunta', () => {
  const t = leer('src/components/formulario/Postulacion.tsx')
  expect(t).toContain('URL_MINVU_CONECTA')
  expect(t).toContain('Abrir Minvu Conecta')
  expect((t.match(/Abrir Minvu Conecta/g) ?? []).length).toBe(1)
})

test('«Tu ficha» deja marcar el paso como hecho solo con consentimiento de datos, y muestra «Listo»', () => {
  const q = leer('src/components/siguiente/QueHago.tsx')
  expect(q).toContain('Ya me inscribí')
  expect(q).toContain('onMinvuConecta')
  expect(q).toMatch(/p\.hecho/)
  expect(q).toContain('Listo')
  const a = leer('src/App.tsx')
  expect(a).toMatch(/onMinvuConecta=\{consentimiento\.postulacion \?/)
})

test('no hay seguimiento de clics: marcar el paso solo cambia la ficha local', () => {
  for (const f of ['src/components/siguiente/QueHago.tsx', 'src/components/formulario/Postulacion.tsx']) {
    expect(leer(f)).not.toMatch(/fetch\(|sendBeacon|analytics|gtag/i)
  }
})
