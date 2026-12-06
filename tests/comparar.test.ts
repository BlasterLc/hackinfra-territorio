import { expect, test, vi } from 'vitest'
import { buscarLugaresApi, entornoDe, pedirResumen } from '../lib/cliente'
import { comparar } from '../lib/comparar'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios }
const caido = vi.fn(async () => { throw new Error('red') }) as unknown as typeof fetch

test('la familia de ejemplo se compara con datos reales', () => {
  const r = comparar(FAMILIA_EJEMPLO, [...PROYECTOS_EJEMPLO, 'no-existe'], datos, null)
  expect(r.hoy.costoMoverseMes).toBeGreaterThan(0)
  expect(r.opciones.map(o => o.proyecto.id)).toEqual(PROYECTOS_EJEMPLO)
  for (const o of r.opciones) {
    expect(o.escenario.eventos).toHaveLength(4)
    expect(o.frase).toContain('al año viajando')
    expect(o.plantilla).toContain(o.proyecto.nombre)
  }
})

test('sin servicios, el entorno de la casa conserva salud y colegios', async () => {
  const e = await entornoDe(FAMILIA_EJEMPLO.hogar!, datos, caido)
  expect(e.salud).not.toBeNull()
  expect(e).toMatchObject({ paradero: null, metro: null, riesgo: null })
})

test('sin red no hay candidatos y el resumen es la plantilla', async () => {
  expect(await buscarLugaresApi('Alameda', caido)).toEqual([])
  const { hoy, opciones } = comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, datos, null)
  expect(await pedirResumen(hoy, opciones[0].escenario, caido)).toEqual({ texto: opciones[0].plantilla, origen: 'plantilla' })
})
