import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { titularAgregado } from '../lib/agregado'

const leer = (p: string) => readFileSync(p, 'utf8')

test('el titular dice el hallazgo real, con el rango entre el mejor y el peor proyecto', () => {
  const t = titularAgregado({ pares: 3488, pctAhorra: 37, medianaHoras: 64 }, [
    { id: '1', nombre: 'A', comuna: 'X', viviendas: 1, medianaHoras: -180, pctAhorra: 100, n: 1 },
    { id: '2', nombre: 'B', comuna: 'Y', viviendas: 1, medianaHoras: 500, pctAhorra: 0, n: 1 },
  ])
  expect(t).toContain('37 %')
  expect(t).toContain('680 horas al año')
})

test('la pantalla está rotulada como simulación, lista sus límites y no se presenta como medición', () => {
  const c = leer('src/components/agregado/Agregado.tsx')
  expect(c).toContain('Simulación con familias ficticias')
  for (const limite of ['no mide cuántas familias', 'ni cupos', 'Serviu']) expect(c).toContain(limite)
  expect(c).toContain('/data/agregado.json')
  expect(c).toContain('sin dato')
  expect(c).not.toMatch(/DS ?\d+/)
})

test('es una pantalla aparte: fuera de los pasos del flujo, con entrada desde la portada y vuelta', () => {
  expect(leer('lib/estado.ts')).toMatch(/Paso = [^\n]*'agregado'/)
  const e = leer('lib/estado.ts')
  expect(e.slice(e.indexOf('PASOS_FLUJO'), e.indexOf('PASO_DEL_EJEMPLO'))).not.toContain('agregado')
  expect(leer('src/App.tsx')).toContain("paso === 'agregado'")
  expect(leer('src/components/inicio/Inicio.tsx')).toContain('onAgregado')
  expect(leer('src/components/agregado/Agregado.tsx')).toContain('Volver')
})

test('fuera del flujo (portada, simulación) el menú del teléfono no dice «Paso 0 de 6»', () => {
  const c = leer('src/components/comun/Cabecera.tsx')
  expect(c).toContain('Ir a un paso')
  expect(c).toMatch(/n < 0 \? 'Ir a un paso'/)
})

test('la primera viñeta de «Cómo leer esto» describe a las familias sin repetir verbos', () => {
  const c = leer('src/components/agregado/Agregado.tsx')
  expect(c).not.toContain("d.familias.map(f => f.nombre).join(' y ')")
  expect(c).toContain('Dos familias tipo: un adulto que trabaja en Santiago centro y otro en Providencia')
})
