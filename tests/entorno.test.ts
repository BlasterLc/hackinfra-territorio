import { expect, test } from 'vitest'
import { entornoBasico } from '../lib/entorno'

const A = { lat: -33.45, lon: -70.65 }
const a500 = { lat: -33.4545, lon: -70.65 }, lejos = { lat: -33.5, lon: -70.65 }

test('sin datos cargados todo es sin dato', () => {
  expect(entornoBasico(A, { salud: [], colegios: [] })).toEqual({ salud: null, colegios1km: null, colegioCercano: null })
})

test('cuenta colegios a 1 km y prefiere el gratuito más cercano', () => {
  const r = entornoBasico(A, { salud: [{ nombre: 'CESFAM', tipo: 'CESFAM', publico: true, punto: lejos }], colegios: [
    { nombre: 'Gratis', pago: 'GRATUITO', gratuito: true, punto: a500 },
    { nombre: 'Pagado', pago: 'MAS', gratuito: false, punto: A },
    { nombre: 'Lejano', pago: 'GRATUITO', gratuito: true, punto: lejos },
  ] })
  expect(r.colegios1km).toEqual({ total: 2, gratuitos: 1 })
  expect(r.colegioCercano?.nombre).toBe('Gratis')
  expect(r.salud?.metros).toBeGreaterThan(5000)
})

test('las escuelas especiales, de adultos o solo parvularias no cuentan', () => {
  const r = entornoBasico(A, { salud: [], colegios: [
    { nombre: 'Especial', pago: 'GRATUITO', gratuito: true, regular: false, punto: A },
    { nombre: 'Básica', pago: 'GRATUITO', gratuito: true, regular: true, punto: a500 },
  ] })
  expect(r.colegioCercano?.nombre).toBe('Básica')
  expect(r.colegios1km).toEqual({ total: 1, gratuitos: 1 })
})
