// Genera public/data/agregado.json. Solo corre con GENERAR_AGREGADO=1: `GENERAR_AGREGADO=1 npx vitest run tests/generar-agregado.test.ts`.
import { writeFileSync } from 'node:fs'
import { test } from 'vitest'
import { FAMILIAS_TIPO, origenesPorComuna, resumir, simular } from '../lib/agregado'
import { prepararRed } from '../lib/red'
import type { Precios, Proyecto } from '../lib/tipos'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import cruda from '../public/data/red.json'
import salud from '../public/data/salud.json'

test.runIf(process.env.GENERAR_AGREGADO === '1')('genera el agregado', () => {
  const todos = proyectos as unknown as Proyecto[]
  const ds19 = todos.filter(p => p.programa !== 'DS49')
  const datos = { proyectos: todos, precios: precios as Precios, salud, colegios, red: prepararRed(cruda as never) }
  const origenes = origenesPorComuna(todos)
  const celdas = simular(datos, ds19, origenes)
  const r = resumir(celdas, ds19)
  const salida = { generado: new Date().toISOString().slice(0, 10), origenes: origenes.length, sinDato: ds19.length - r.proyectos.length,
    familias: FAMILIAS_TIPO.map(({ id, nombre, descripcion }) => ({ id, nombre, descripcion })), ...r }
  writeFileSync('public/data/agregado.json', JSON.stringify(salida))
}, 300000)
