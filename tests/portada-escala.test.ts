import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { contarProyectos } from '../lib/cliente'
import { COMUNAS_RM } from '../lib/formato'

const leer = (p: string) => readFileSync(p, 'utf8')
const json = (x: unknown) => new Response(JSON.stringify(x), { status: 200 })

test('contarProyectos cuenta las comunas distintas con al menos un proyecto', async () => {
  const f = (async () => json([
    { comuna: 'Quilicura', viviendas: 10 }, { comuna: 'Quilicura', viviendas: 20, programa: 'DS49' }, { comuna: 'Buin', viviendas: 5 },
  ])) as unknown as typeof fetch
  expect(await contarProyectos(f)).toEqual({ proyectos: 3, viviendas: 35, ds49: 1, comunas: 2 })
})

test('la RM tiene 52 comunas', () => {
  expect(COMUNAS_RM).toBe(52)
})

test('la portada da la escala del problema con su fuente y sin nombrar programas', () => {
  const t = leer('src/components/inicio/Inicio.tsx')
  expect(t).toContain('44.243')
  expect(t).toContain('siguen sin aplicar')
  expect(t).toContain('https://www.camara.cl/cms/?p=99441')
  expect(t).toContain('conteo.comunas')
  expect(t).toContain('COMUNAS_RM')
  expect(t).not.toMatch(/DS ?\d+/)
})
