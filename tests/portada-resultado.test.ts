import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { comparar } from '../lib/comparar'
import { CONFIG } from '../lib/config'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { EJEMPLO_PORTADA } from '../lib/ejemplo-portada'
import { prepararRed } from '../lib/red'
import colegios from '../public/data/colegios.json'
import precios from '../public/data/precios.json'
import proyectos from '../public/data/proyectos.json'
import cruda from '../public/data/red.json'
import salud from '../public/data/salud.json'

const i = readFileSync('src/components/inicio/Inicio.tsx', 'utf8')
const css = readFileSync('src/estilos.css', 'utf8')

test('las cifras de la tarjeta de la portada son las mismas que muestra Comparar con la familia de ejemplo', () => {
  const r = comparar(FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO, { proyectos: proyectos as never, precios: precios as never, salud, colegios, red: prepararRed(cruda as never) } as never, null)
  const o = r.opciones[0]
  const hoyAnio = Math.round((r.hoy.horasMes! / CONFIG.SEMANAS_MES) * CONFIG.SEMANAS_ANIO)
  expect(o.proyecto.nombre).toBe(EJEMPLO_PORTADA.proyecto)
  expect(EJEMPLO_PORTADA.menos).toBe(-o.diferencia!.horas)
  expect(EJEMPLO_PORTADA.hoy).toBe(hoyAnio)
  expect(EJEMPLO_PORTADA.alla).toBe(hoyAnio + o.diferencia!.horas)
})

test('la tarjeta de la portada muestra el resultado, no el checklist: dos barras y una frase que dice «estimado»', () => {
  expect(i).not.toContain('Así se ve tu ficha')
  expect(i).toContain('Así se ve el resultado')
  expect(i).toContain('className="barras-ejemplo"')
  expect(i).toContain('EJEMPLO_PORTADA.menos')
  expect(i).toMatch(/horas menos al año viajando que hoy \(estimado\)/)
  expect(i).toContain('Ilustración con una familia ficticia')
  expect(css).toMatch(/\.barras-ejemplo/)
  expect(css).toMatch(/\.barra-hoy/)
  expect(css).toMatch(/\.barra-alla \{[^}]*var\(--gana\)/)
})

test('la portada tiene dos botones y la tira de cuatro pasos ya no está', () => {
  expect(i).not.toContain('className="tira"')
  expect(i).not.toContain('<li>Tu subsidio</li>')
  const fila = i.match(/<div className="fila">[\s\S]*?<\/div>/)?.[0] ?? ''
  expect(fila.match(/<button/g)?.length).toBe(2)
  expect(fila).toContain('Empezar')
  expect(fila).toContain('Ver un ejemplo')
  expect(i).toMatch(/escala-problema[\s\S]*onAgregado[\s\S]*Dónde se ahorra más tiempo/)
})

test('la tarjeta se ve también en el teléfono y va justo después de los botones', () => {
  expect(css).not.toMatch(/\.vista-previa \{ display: none/)
  expect(i.indexOf('className="vista-previa"')).toBeGreaterThan(i.indexOf('className="fila"'))
  expect(i.indexOf('className="vista-previa"')).toBeLessThan(i.indexOf('className="escala-problema"'))
})
