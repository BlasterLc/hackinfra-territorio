import { expect, test } from 'vitest'
import { comparar } from '../lib/comparar'
import { lineaDelDia, rangoDelDia } from '../lib/dia'
import { entornoBasico } from '../lib/entorno'
import { FAMILIA_EJEMPLO, FICHA_VACIA, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { titularAnual } from '../lib/formato'
import { marcaPrioridad, pasosSiguientes } from '../lib/pasos'
import { filasComparacion } from '../lib/tabla'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios }
const casa = { ...entornoBasico(FAMILIA_EJEMPLO.hogar!, datos), paradero: null, metro: null, riesgo: null }
const r = comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, datos, casa)
const fila = (filas: ReturnType<typeof filasComparacion>, t: string) => filas.find(f => f.titulo === t)!.valores

test('la línea del día tiene ida y vuelta de cada integrante, hoy y allá', () => {
  const l = lineaDelDia(FAMILIA_EJEMPLO, r.hoy, r.opciones[0].escenario)
  expect(l.map(x => x.etiqueta)).toEqual(['Adulto 1', 'Estudiante 1'])
  expect(l[0].hoy).toEqual({ sale: '07:38', entra: '08:30', termina: '18:00', llega: '18:52', minutos: 52, aPie: false })
  expect(l[1].alla).toMatchObject({ sale: '07:53', minutos: 7, aPie: true })
})

test('sin estimación de transporte la fila queda sin dato, no en cero', () => {
  const sin = { ...r.opciones[0].escenario, eventos: [] }
  expect(lineaDelDia(FAMILIA_EJEMPLO, r.hoy, sin)[0].alla).toBeNull()
})

test('el rango del día cubre todos los viajes en horas completas', () => {
  expect(rangoDelDia(lineaDelDia(FAMILIA_EJEMPLO, r.hoy, r.opciones[0].escenario))).toEqual({ desde: 7 * 60, hasta: 20 * 60 })
  expect(rangoDelDia([])).toEqual({ desde: 6 * 60, hasta: 21 * 60 })
})

test('el titular anual separa la cifra destacada', () => {
  expect(titularAnual({ horas: -300, jornadas: -37 })).toEqual({ destacado: '300 horas menos', resto: 'al año viajando', detalle: 'Son 37 jornadas de 8 horas. Estimado.' })
  expect(titularAnual({ horas: 145, jornadas: 18 }).destacado).toBe('145 horas más')
  expect(titularAnual({ horas: 0, jornadas: 0 }).destacado).toBe('Las mismas horas')
  expect(titularAnual(null).destacado).toBe('Sin dato')
})

test('el total solo aparece cuando todas las columnas tienen vivienda', () => {
  expect(fila(filasComparacion(r.hoy, r.opciones), 'Total al mes con lo ingresado')).toEqual(['No comparable: falta vivienda', 'No comparable: falta vivienda', 'No comparable: falta vivienda'])
  const f = { ...FAMILIA_EJEMPLO, viviendaPorProyecto: { '191127': 200000, '191199': 180000 } }
  const c = comparar(f, PROYECTOS_EJEMPLO, datos, casa)
  expect(fila(filasComparacion(c.hoy, c.opciones), 'Total al mes con lo ingresado')).toEqual(['$345.682', '$234.424', '$214.424'])
})

test('lo que falta se dice «Sin dato» y el riesgo vacío no se presenta como seguro', () => {
  const filas = filasComparacion(r.hoy, r.opciones)
  expect(fila(filas, 'Otros gastos')).toEqual(['Sin dato', 'Sin dato', 'Sin dato'])
  expect(fila(filas, 'Paradero')[0]).toBe('Sin dato')
  expect(fila(filas, 'Riesgo en el plan regulador')).toEqual(['Sin dato', 'Sin zona marcada*', 'Sin zona marcada*'])
})

test('los pasos incluyen Minvu Conecta aclarando que no es postulación', () => {
  const p = pasosSiguientes()
  expect(p).toHaveLength(3)
  expect(p[0].url).toBe('https://www.minvu.gob.cl/contactenos/minvu-conecta/')
  expect(p[0].detalle).toContain('No es una postulación')
})

test('la marca de prioridad solo sale con subsidio sin aplicar y dice su límite', () => {
  expect(marcaPrioridad(false)).toBeNull()
  expect(marcaPrioridad(null)).toBeNull()
  expect(marcaPrioridad(true)!.texto).toContain('solo en proyectos sobre suelo Serviu, fiscal o público')
  expect(FICHA_VACIA.postulacion.subsidioSinAplicar).toBeNull()
})
