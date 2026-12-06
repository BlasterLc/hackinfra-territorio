import { describe, expect, test } from 'vitest'
import { FICHA_VACIA } from '../lib/ejemplo'
import { FAMILIA_EJEMPLO } from '../lib/ejemplo'
import { evaluarProgramas } from '../lib/programas'
import type { Ficha } from '../lib/tipos'

const con = (p: Partial<Ficha['postulacion']>): Ficha => ({ ...FICHA_VACIA, postulacion: { ...FICHA_VACIA.postulacion, ...p } })
const ver = (f: Ficha, id: 'ds19' | 'ds49' | 'ds1') => evaluarProgramas(f).find(r => r.id === id)!

describe('ficha vacía', () => {
  test('todo es falta de dato y nada se afirma', () => {
    for (const r of evaluarProgramas(FICHA_VACIA)) { expect(r.estado).toBe('falta_dato'); expect(r.faltan.length).toBeGreaterThan(0) }
  })
  test('devuelve los tres programas, cada uno con fuente', () => {
    const r = evaluarProgramas(FICHA_VACIA)
    expect(r.map(x => x.id)).toEqual(['ds19', 'ds49', 'ds1'])
    for (const x of r) expect(x.fuenteUrl).toMatch(/^https:\/\//)
  })
})

describe('DS49 individual', () => {
  const base = { tramoRSH: 40, ahorroUF: 12, duenoVivienda: false, subsidioAntes: false }
  test('cumple con RSH 40%, 10 UF y sin vivienda', () => { expect(ver(con(base), 'ds49').estado).toBe('cumple') })
  test('no cumple sobre 40% de RSH', () => { expect(ver(con({ ...base, tramoRSH: 50 }), 'ds49').estado).toBe('no_cumple') })
  test('no cumple con menos de 10 UF', () => { expect(ver(con({ ...base, ahorroUF: 9.5 }), 'ds49').estado).toBe('no_cumple') })
  test('no cumple si ya usaron un subsidio', () => { expect(ver(con({ ...base, subsidioAntes: true }), 'ds49').estado).toBe('no_cumple') })
  test('no cumple si son dueños de una vivienda', () => { expect(ver(con({ ...base, duenoVivienda: true }), 'ds49').estado).toBe('no_cumple') })
  test('un dato en contra gana a un dato que falta', () => { expect(ver(con({ tramoRSH: 80 }), 'ds49').estado).toBe('no_cumple') })
  test('sin saber el ahorro pide el ahorro', () => {
    const r = ver(con({ ...base, ahorroUF: null }), 'ds49')
    expect(r.estado).toBe('falta_dato'); expect(r.faltan).toContain('ahorro actual')
  })
  test('menor de edad no cumple', () => { expect(ver(con({ ...base, edad: 17 }), 'ds49').estado).toBe('no_cumple') })
  test('apunta a un enlace oficial: no hay proyectos DS49 en el mapa', () => { expect(ver(con(base), 'ds49').camino).toBe('enlace') })
})

describe('DS1 por tramo', () => {
  const base = { duenoVivienda: false, subsidioAntes: false, cuentaAhorro12m: true, edad: 35 }
  test('tramo 1: ahorro 30 UF y RSH 60%', () => {
    const r = ver(con({ ...base, tramoRSH: 60, ahorroUF: 30 }), 'ds1')
    expect(r.estado).toBe('cumple'); expect(r.motivo).toMatch(/tramo 1/i)
  })
  test('tramo 2: ahorro 40 UF y RSH 80% no entra al tramo 1', () => {
    const r = ver(con({ ...base, tramoRSH: 80, ahorroUF: 40 }), 'ds1')
    expect(r.estado).toBe('cumple'); expect(r.motivo).toMatch(/tramo 2/i); expect(r.motivo).not.toMatch(/tramo 1/i)
  })
  test('un adulto mayor de 65 con RSH 90% y 30 UF entra al tramo 1', () => {
    expect(ver(con({ ...base, edad: 66, tramoRSH: 90, ahorroUF: 30 }), 'ds1').motivo).toMatch(/tramo 1/i)
  })
  test('con 60 años el tramo 1 sigue en 60% de RSH, pero el tramo 2 llega a 90%', () => {
    const r = ver(con({ ...base, edad: 62, tramoRSH: 90, ahorroUF: 40 }), 'ds1')
    expect(r.motivo).toMatch(/tramo 2/i); expect(r.motivo).not.toMatch(/tramo 1/i)
  })
  test('tramo 3: ahorro 80 UF y RSH 90%', () => { expect(ver(con({ ...base, tramoRSH: 90, ahorroUF: 80 }), 'ds1').motivo).toMatch(/tramo 3/i) })
  test('tramo 4: 200 UF no pide los 12 meses de cuenta', () => {
    const r = ver(con({ ...base, cuentaAhorro12m: false, tramoRSH: 90, ahorroUF: 200 }), 'ds1')
    expect(r.estado).toBe('cumple'); expect(r.motivo).toMatch(/tramo 4/i); expect(r.motivo).not.toMatch(/tramo 3/i)
  })
  test('sobre 90% de RSH, el tramo 3 depende del tope de ingreso', () => {
    const dentro = ver(con({ ...base, tramoRSH: 100, ahorroUF: 80, ingresoMensualCLP: 3_000_000, personasNucleo: 4 }), 'ds1')
    expect(dentro.estado).toBe('cumple'); expect(dentro.motivo).toMatch(/tramo 3/i)
    const fuera = ver(con({ ...base, tramoRSH: 100, ahorroUF: 80, ingresoMensualCLP: 4_000_000, personasNucleo: 4 }), 'ds1')
    expect(fuera.estado).toBe('no_cumple')
  })
  test('sobre 90% sin ingreso pide ingreso y personas', () => {
    const r = ver(con({ ...base, tramoRSH: 100, ahorroUF: 80 }), 'ds1')
    expect(r.estado).toBe('falta_dato'); expect(r.faltan).toEqual(expect.arrayContaining(['ingreso mensual del grupo', 'personas del núcleo']))
  })
  test('menos de 30 UF no cumple ningún tramo', () => {
    const r = ver(con({ ...base, tramoRSH: 50, ahorroUF: 20 }), 'ds1')
    expect(r.estado).toBe('no_cumple'); expect(r.motivo).toMatch(/30 UF/)
  })
  test('cuenta de ahorro sin 12 meses descarta los tramos 1 a 3', () => {
    expect(ver(con({ ...base, cuentaAhorro12m: false, tramoRSH: 60, ahorroUF: 45 }), 'ds1').estado).toBe('no_cumple')
  })
  test('sin saber la cuenta no afirma: pide si tiene 12 meses', () => {
    const r = ver(con({ ...base, cuentaAhorro12m: null, tramoRSH: 60, ahorroUF: 45 }), 'ds1')
    expect(r.estado).toBe('falta_dato'); expect(r.faltan).toContain('si la cuenta de ahorro tiene 12 meses')
  })
  test('la edad solo se pregunta si cambia el resultado', () => {
    const sinEdad = { ...base, edad: null }
    // RSH 40 entra al tramo 1 sea cual sea la edad
    expect(ver(con({ ...sinEdad, tramoRSH: 40, ahorroUF: 30 }), 'ds1').estado).toBe('cumple')
    // RSH 90 con 30 UF solo entra si es adulto mayor: ahí la edad decide
    const r = ver(con({ ...sinEdad, tramoRSH: 90, ahorroUF: 30 }), 'ds1')
    expect(r.estado).toBe('falta_dato'); expect(r.faltan).toContain('edad')
  })
  test('un subsidio recibido y no usado queda por revisar, no como «cumple»', () => {
    const r = ver(con({ ...base, tramoRSH: 60, ahorroUF: 30, subsidioSinAplicar: true }), 'ds1')
    expect(r.estado).toBe('revisar')
  })
  test('ya usaron un subsidio: no cumple', () => { expect(ver(con({ ...base, tramoRSH: 60, ahorroUF: 30, subsidioAntes: true }), 'ds1').estado).toBe('no_cumple') })
  test('dueños de vivienda: no cumple', () => { expect(ver(con({ ...base, tramoRSH: 60, ahorroUF: 30, duenoVivienda: true }), 'ds1').estado).toBe('no_cumple') })
  test('el camino es el portal oficial y dice que no hay proyectos propios', () => {
    const r = ver(con({ ...base, tramoRSH: 60, ahorroUF: 30 }), 'ds1')
    expect(r.camino).toBe('enlace'); expect(r.enlaceUrl).toContain('encuentratuvivienda.minvu.cl')
  })
})

describe('DS19', () => {
  test('con la familia de ejemplo sigue el flujo del mapa', () => { expect(ver(FAMILIA_EJEMPLO, 'ds19').camino).toBe('mapa') })
  test('RSH sobre 90% no cumple ni se afirma', () => {
    const r = ver(con({ tramoRSH: 100, ahorroUF: 60, duenoVivienda: false, subsidioAntes: false }), 'ds19')
    expect(['revisar', 'no_cumple']).toContain(r.estado)
  })
  test('quien es dueño no cumple', () => { expect(ver(con({ tramoRSH: 60, ahorroUF: 60, duenoVivienda: true }), 'ds19').estado).toBe('no_cumple') })
})

describe('lenguaje', () => {
  test('nunca dice «calificas» ni «hay cupo»', () => {
    for (const f of [FICHA_VACIA, FAMILIA_EJEMPLO, con({ tramoRSH: 40, ahorroUF: 50, duenoVivienda: false })])
      for (const r of evaluarProgramas(f)) expect(`${r.motivo} ${r.faltan.join(' ')}`).not.toMatch(/calificas|hay cupo|te alcanza/i)
  })
})
