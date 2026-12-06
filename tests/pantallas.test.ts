import { expect, test } from 'vitest'
import { cargarDatos, pedirResumen } from '../lib/cliente'
import { comparar } from '../lib/comparar'
import { lineaDelDia, rangoDelDia } from '../lib/dia'
import { entornoBasico } from '../lib/entorno'
import { FAMILIA_EJEMPLO, FICHA_VACIA, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { notaTiempos, titularAnual } from '../lib/formato'
import { filasRanking } from '../lib/ranking-vista'
import { ordenarProyectos } from '../lib/orden'
import { marcaPrioridad, pasosSiguientes } from '../lib/pasos'
import { filasComparacion } from '../lib/tabla'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios }
const casa = { ...entornoBasico(FAMILIA_EJEMPLO.hogar!, datos), paradero: null, metro: null, riesgo: null }
// Par fijo para estas pruebas: sus cifras no dependen de qué proyectos muestre el ejemplo.
const PAR_DE_PRUEBA = ['191127', '191199']
const r = comparar(FAMILIA_EJEMPLO, PAR_DE_PRUEBA, datos, casa)
const fila = (filas: ReturnType<typeof filasComparacion>, t: string) => filas.find(f => f.titulo === t)!.valores

test('la línea del día tiene ida y vuelta de cada integrante, hoy y allá', () => {
  const l = lineaDelDia(FAMILIA_EJEMPLO, r.hoy, r.opciones[0].escenario)
  expect(l.map(x => x.etiqueta)).toEqual(['Adulto 1', 'Estudiante 1'])
  expect(l[0].hoy).toEqual({ sale: '07:38', entra: '08:30', termina: '18:00', llega: '18:52', minutos: 52, aPie: false })
  // Sin cambio de colegio, el estudiante sigue yendo a su destino de hoy: ya no son 7 min a pie.
  expect(l[1].alla?.aPie).toBe(false)
  expect(l[1].alla?.minutos).toBeGreaterThan(30)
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
  expect(titularAnual({ horas: -300, jornadas: -37 })).toEqual({ destacado: '300 horas menos', resto: 'al año viajando', detalle: 'Equivale a 37 días de trabajo de 8 horas. Estimado.' })
  expect(titularAnual({ horas: 145, jornadas: 18 }).destacado).toBe('145 horas más')
  expect(titularAnual({ horas: 0, jornadas: 0 }).destacado).toBe('Las mismas horas')
  expect(titularAnual(null).destacado).toBe('Sin dato')
})

test('el total solo aparece cuando todas las columnas tienen vivienda', () => {
  expect(fila(filasComparacion(r.hoy, r.opciones), 'Total al mes con lo ingresado')).toEqual(['No comparable: falta vivienda', 'No comparable: falta vivienda', 'No comparable: falta vivienda'])
  const f = { ...FAMILIA_EJEMPLO, viviendaPorProyecto: { '191127': 200000, '191199': 180000 } }
  const c = comparar(f, PAR_DE_PRUEBA, datos, casa)
  expect(fila(filasComparacion(c.hoy, c.opciones), 'Total al mes con lo ingresado')).toEqual(['$345.682', '$245.682', '$225.682'])
})

test('lo que falta se dice «Sin dato» y el riesgo vacío no se presenta como seguro', () => {
  const filas = filasComparacion(r.hoy, r.opciones)
  expect(fila(filas, 'Cuentas y otros gastos')).toEqual(['Sin dato', 'Sin dato', 'Sin dato'])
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

test('el puesto no cambia al filtrar por comuna y los sin dato van aparte', () => {
  const todo = filasRanking(ordenarProyectos(FAMILIA_EJEMPLO, datos, casa, 'horas'), r.hoy, 'horas', '')
  const solo = filasRanking(ordenarProyectos(FAMILIA_EJEMPLO, datos, casa, 'horas'), r.hoy, 'horas', 'Quilicura')
  const andes = solo.puestos.find(x => x.proyecto.id === '191127')!
  expect(andes.puesto).toBe(todo.puestos.find(x => x.proyecto.id === '191127')!.puesto)
  expect(andes.puesto).toBeGreaterThan(1)
  expect(andes.detalle).toBe('87 h al mes viajando')
  // Sin suponer cambio de colegio (y con tiempos en línea recta): más horas, no menos.
  expect(andes.cambio).toEqual({ texto: '124 h más al año que hoy', mejora: false })
  expect(solo.puestos.every(x => x.proyecto.comuna === 'Quilicura')).toBe(true)
  expect(todo.sinDato.length).toBeGreaterThan(0)
  expect(todo.sinDato[0]).toMatchObject({ puesto: null, detalle: 'Sin dato', cambio: null })
})

test('en el orden por gasto la diferencia es mensual', () => {
  const f = filasRanking(ordenarProyectos(FAMILIA_EJEMPLO, datos, casa, 'costo'), r.hoy, 'costo', 'Quilicura')
  const andes = f.puestos.find(x => x.proyecto.id === '191127')!
  expect(andes.detalle).toBe('$45.682 al mes en moverse')
  // Sin suponer cambio de colegio, moverse cuesta lo mismo que hoy: no hay diferencia que mostrar.
  expect(andes.cambio).toBeNull()
})

test('la nota de estimación dice con qué se calculó', () => {
  expect(notaTiempos(true)).toContain('recorridos y frecuencias programadas de Red y Metro (DTPM)')
  expect(notaTiempos(true)).toContain('no consideran tráfico ni atrasos')
  expect(notaTiempos(false)).toContain('línea recta')
})

test('la red se carga aparte: si falla, la app sigue con la estimación en línea recta', async () => {
  const json = (v: unknown) => new Response(JSON.stringify(v))
  const sinRed = await cargarDatos((async (u: string) => (u.endsWith('red.json') ? new Response('', { status: 404 }) : json([]))) as typeof fetch)
  expect(sinRed.red).toBeUndefined()
  const conRed = await cargarDatos((async (u: string) => json(u.endsWith('red.json') ? { s: [], p: [] } : [])) as typeof fetch)
  expect(conRed.red).toBeDefined()
})

test('al modelo solo viajan el nombre, el costo y las horas, nunca horarios ni entorno', async () => {
  let cuerpo: Record<string, Record<string, unknown>> = {}
  await pedirResumen(r.hoy, r.opciones[0].escenario, (async (_u: string, init: RequestInit) => { cuerpo = JSON.parse(String(init.body)); return Response.json({ texto: 'x', origen: 'plantilla' }) }) as unknown as typeof fetch)
  for (const e of [cuerpo.hoy, cuerpo.otro]) expect(Object.keys(e).sort()).toEqual(['costoMoverseMes', 'horasMes', 'nombre'])
})
