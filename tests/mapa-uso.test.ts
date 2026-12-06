import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { tonoDe } from '../lib/mapa'

const leer = (p: string) => readFileSync(p, 'utf8')

test('el tono de cada punto sale de si el proyecto baja o sube el tiempo de viaje', () => {
  expect(tonoDe({ mejora: true })).toBe('mejora')
  expect(tonoDe({ mejora: false })).toBe('peor')
  expect(tonoDe(undefined)).toBe('neutro')
  expect(tonoDe(null)).toBe('neutro')
})

test('al tocar un punto de proyecto se abre un cuadro con el detalle y el botón para elegir', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).toContain('Popup')
  expect(m).toContain('accion')
  expect(m).toContain('textContent')
  expect(m).not.toContain('setHTML')
  const p = leer('src/components/proyectos/Proyectos.tsx')
  expect(p).toContain('accion')
  expect(p).toContain('detalle')
  expect(p).toContain('tonoDe')
})

test('el mapa tiene un botón para volver a encuadrar y una leyenda de colores en Proyectos', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).toContain('Volver a encuadrar')
  expect(m).toContain('fitBounds')
  expect(leer('src/estilos.css')).toMatch(/\.recentrar/)
  expect(leer('src/estilos.css')).toMatch(/\.marca\.mejora/)
  expect(leer('src/components/proyectos/Proyectos.tsx')).toContain('Verde azulado')
})

test('cercanos devuelve salud a 2 km y colegios regulares a 1 km, con nombre y distancia', async () => {
  const { cercanos } = await import('../lib/mapa')
  const p = { lat: -33.45, lon: -70.66 }
  const datos = {
    salud: [{ nombre: 'Cesfam Uno', tipo: 'Cesfam', publico: true, punto: { lat: -33.451, lon: -70.66 } }, { nombre: 'Clínica Lejana', tipo: 'Clínica', publico: false, punto: { lat: -33.6, lon: -70.66 } }],
    colegios: [
      { nombre: 'Escuela A', pago: 'Gratuito', gratuito: true, punto: { lat: -33.452, lon: -70.66 } },
      { nombre: 'Jardín B', pago: 'Gratuito', gratuito: true, regular: false, punto: { lat: -33.452, lon: -70.661 } },
      { nombre: 'Colegio Lejos', pago: 'Pagado', gratuito: false, punto: { lat: -33.5, lon: -70.66 } },
    ],
  }
  const r = cercanos(p, datos)
  expect(r.map(x => x.etiqueta)).toEqual(['Cesfam Uno', 'Escuela A'])
  expect(r.map(x => x.tipo)).toEqual(['salud', 'colegio'])
  expect(r[0].detalle).toMatch(/^Cesfam · público · a \d+ m$/)
  expect(r[1].detalle).toMatch(/^Colegio gratuito · a \d+ m$/)
})

test('la vista del barrio deja mostrar u ocultar colegios y salud cerca del proyecto', () => {
  const v = leer('src/components/comparar/VistaBarrio.tsx')
  expect(v).toContain('cercanos')
  expect(v).toMatch(/type="checkbox"/)
  expect(v).toContain('en línea recta')
  expect(leer('src/components/comparar/Comparar.tsx')).toContain('<VistaBarrio proyecto={o.proyecto} datos={datos} hogar={ficha.hogar} />')
  expect(leer('src/estilos.css')).toMatch(/\.marca\.salud/)
})

test('las casillas con texto usan la clase casilla: texto al lado, sin saltar de línea', () => {
  for (const f of ['src/components/datos/Consentir.tsx', 'src/components/subsidio/Subsidio.tsx', 'src/components/formulario/Formulario.tsx', 'src/components/comparar/VistaBarrio.tsx']) {
    expect(leer(f)).toMatch(/<label className="casilla"><input type="checkbox"/)
  }
  const css = leer('src/estilos.css')
  expect(css).toMatch(/\.casilla \{[^}]*flex-wrap: nowrap/)
  expect(css).toMatch(/\.casilla input\[type=checkbox\] \{[^}]*flex: none/)
})

test('al tocar cualquier círculo se abre un cuadro: Casa y destinos en Tu vida hoy, salud y colegios en Comparar', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).toContain("'Escape'")
  expect(m).not.toContain('innerHTML')
  const f = leer('src/components/formulario/Formulario.tsx')
  expect(f).toContain('Cambiar este lugar')
  expect(f).toContain('accion')
  const v = leer('src/components/comparar/VistaBarrio.tsx')
  expect(v).toContain('detalle: c.detalle')
  expect(v).not.toContain('Pasa el cursor')
})

test('el bloque 3D es esquemático, con rótulo claro y una nota honesta; ya no hay pilar', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).not.toContain("'pilar'")
  expect(m).toContain("'formas'")
  expect(m).toContain('rotulo')
  const v = leer('src/components/comparar/VistaBarrio.tsx')
  expect(v).toContain('Aquí: ')
  expect(v).toContain('Tu casa hoy')
  expect(v).toMatch(/esquemática/)
  expect(v).toMatch(/no es el edificio real/i)
  expect(v).not.toContain('El pilar')
  expect(leer('src/components/comparar/Comparar.tsx')).toMatch(/<VistaBarrio[^>]*hogar=/)
})
