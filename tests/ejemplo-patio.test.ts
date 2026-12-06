import { expect, test } from 'vitest'
import { comparar } from '../lib/comparar'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { prepararRed } from '../lib/red'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import cruda from '../public/data/red.json'
import salud from '../public/data/salud.json'

const datos = { proyectos: proyectos as unknown as Proyecto[], precios: precios as Precios, salud, colegios, red: prepararRed(cruda as never) }

test('el ejemplo parte con un proyecto donde la familia gana tiempo sin cambiar de colegio, y uno donde no', () => {
  expect(PROYECTOS_EJEMPLO).toEqual(['195862', '191199'])
  const [a, b] = comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, datos, null).opciones
  expect(a.proyecto.nombre).toContain('Patio Buenos Aires')
  expect(a.diferencia!.horas).toBeLessThan(-300)
  expect(b.diferencia!.horas).toBeGreaterThan(0)
})
