import { expect, test } from 'vitest'
import { FICHA_VACIA } from '../lib/ejemplo'
import { aplicarHerramienta, type Llamada } from '../lib/ficha'

const usar = (nombre: Llamada['nombre'], args: Record<string, unknown>, f = FICHA_VACIA) => aplicarHerramienta(f, { nombre, args })

test('dos adultos quedan numerados', () => {
  const a = usar('agregar_integrante', { rol: 'trabajo' })
  const b = usar('agregar_integrante', { rol: 'trabajo', medio: 'auto', diasSemana: 3, horaEntrada: '09:00' }, a.ficha)
  expect(b.ficha.integrantes.map(i => i.etiqueta)).toEqual(['Adulto 1', 'Adulto 2'])
  expect(b.ficha.integrantes[1]).toMatchObject({ medio: 'auto', diasSemana: 3, horaEntrada: '09:00' })
  expect(b.mensaje).toContain('adulto-2')
})

test.each([
  ['agregar_integrante', { rol: 'trabajo', diasSemana: 9 }],
  ['agregar_integrante', { rol: 'mascota' }],
  ['agregar_integrante', { rol: 'trabajo', horaEntrada: '25:00' }],
  ['fijar_lugar', { quien: 'hogar', nombre: 'x', lat: -20, lon: -70.6 }],
  ['fijar_lugar', { quien: 'nadie', nombre: 'x', lat: -33.5, lon: -70.6 }],
  ['fijar_gasto', { viviendaActual: -1 }],
  ['fijar_postulacion', { tramoRSH: 120 }],
  ['fijar_postulacion', { tipoSubsidio: 'inventado' }],
  ['fijar_postulacion', { cedulaVigente: 'si' }],
  ['borrar_todo', {}],
] as const)('%s con %j se rechaza sin tocar la ficha', (n, args) => {
  const r = usar(n as Llamada['nombre'], args)
  expect(r.ok).toBe(false)
  expect(r.ficha).toBe(FICHA_VACIA)
})

test('fija casa, destino, gastos y postulación', () => {
  let f = usar('fijar_lugar', { quien: 'hogar', nombre: 'Lo Ovalle', lat: -33.517, lon: -70.659 }).ficha
  f = usar('agregar_integrante', { rol: 'estudio' }, f).ficha
  f = usar('fijar_lugar', { quien: 'estudiante-1', nombre: 'La Cisterna', lat: -33.537, lon: -70.664 }, f).ficha
  f = usar('fijar_gasto', { viviendaActual: 250000 }, f).ficha
  f = usar('fijar_postulacion', { tramoRSH: 60, subsidioSinAplicar: true }, f).ficha
  expect(f.hogarNombre).toBe('Lo Ovalle')
  expect(f.integrantes[0].destinoNombre).toBe('La Cisterna')
  expect(f.gastos).toMatchObject({ viviendaActual: 250000, otros: null })
  expect(f.postulacion).toEqual({ tramoRSH: 60, ahorroUF: null, subsidioSinAplicar: true })
})
