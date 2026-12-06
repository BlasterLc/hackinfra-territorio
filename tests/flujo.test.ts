import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')
const css = leer('src/estilos.css')

test('Tu subsidio lleva a Tu vida hoy; la ficha para el Serviu queda al final', () => {
  const app = leer('src/App.tsx')
  expect(app).toMatch(/consentir\('postulacion'\)\} onFicha=\{\(\) => setPaso\('ficha'\)\}/)
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).toContain('Seguir con tu vida hoy →')
  expect(s).not.toContain('Ver mi ficha →')
})

test('Comparar termina avanzando hacia la ficha, no retrocediendo', () => {
  const c = leer('src/components/comparar/Comparar.tsx')
  expect(c).toContain('Ver mi ficha para el Serviu →')
  expect(c).not.toContain('← Volver a tu ficha')
})

test('Tu ficha cierra el recorrido: avisa que el código lleva los proyectos y ofrece volver a comparar', () => {
  const q = leer('src/components/siguiente/QueHago.tsx')
  expect(q).not.toContain('Después: tu vida en cada proyecto')
  expect(q).not.toContain('Seguir con tu vida hoy')
  expect(q).toContain('Volver a Comparar')
  expect(q).toContain('Si cambias de proyectos, vuelve aquí para imprimirlo otra vez.')
  expect(leer('src/App.tsx')).toMatch(/<QueHago[\s\S]{0,500}onComparar=\{\(\) => setPaso\('comparar'\)\}/)
})

test('la portada lista los pasos en el mismo orden que el menú', () => {
  expect(leer('src/components/inicio/Inicio.tsx')).toContain('<li>Tu subsidio</li><li>Tu vida hoy</li><li>Compara proyectos</li><li>Tu ficha</li>')
})

test('el aviso del dictado dice con claridad qué vale para cada paso', () => {
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).toContain('tu día a día (lugares y horarios)')
  expect(s).toContain('El subsidio, en cambio, se completa aquí, en un formulario.')
  expect(s).not.toContain('y eso viene después. Primero, el subsidio.')
})

test('la leyenda del mapa de Proyectos usa los colores que de verdad se ven', () => {
  const p = leer('src/components/proyectos/Proyectos.tsx')
  expect(p).not.toMatch(/Ámbar|Naranja|Carbón/)
  expect(p).toContain('Verde azulado: baja tu tiempo de viaje. Rojo: lo sube. Oscuro: sin estimación. Con borde grueso: elegido.')
})

test('ni la alerta ni la mejor opción usan una barra lateral de color', () => {
  expect(css).not.toMatch(/\.tarjeta\.aviso \{[^}]*border-left/)
  expect(css).not.toMatch(/\.mejor-opcion \{[^}]*border-left/)
  expect(css).toMatch(/\.mejor-opcion \{[^}]*background: var\(--gana-fondo\)[^}]*color: var\(--gana-texto\)/)
})
