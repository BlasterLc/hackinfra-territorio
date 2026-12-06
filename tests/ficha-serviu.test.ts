import { expect, test } from 'vitest'
import { FAMILIA_EJEMPLO } from '../lib/ejemplo'
import { codificar, decodificar, qrSvg, resumenServiu, urlServiu } from '../lib/ficha-serviu'

const r = resumenServiu(FAMILIA_EJEMPLO, ['191127'])

test('ida y vuelta', () => { expect(decodificar(codificar(r))).toEqual(r) })
test('basura es null', () => { expect(decodificar('basura')).toBeNull(); expect(decodificar('')).toBeNull() })
test('nunca viajan ubicaciones ni gastos', () => {
  const sucio = { ...r, hogar: FAMILIA_EJEMPLO.hogar }
  expect(Object.keys(decodificar(codificar(sucio))!)).toEqual(['v', 'requisitos', 'proyectos', 'subsidioSinAplicar'])
  expect(JSON.stringify(r)).not.toContain('-33.')
})
test('el enlace lleva los datos en el fragmento y genera un QR', async () => {
  const url = urlServiu('https://x.test', r)
  expect(url.startsWith('https://x.test/serviu#d=')).toBe(true)
  expect(await qrSvg(url)).toContain('<svg')
})
