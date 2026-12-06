import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { SIN_CONSENTIMIENTO, conConsentimiento } from '../lib/consentimiento'
import { contarProyectos } from '../lib/cliente'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { AVISO_PRIORIDAD, CATALOGO_REQUISITOS, evaluarRequisitos } from '../lib/requisitos'

const leer = (p: string) => readFileSync(p, 'utf8')

test('la familia de ejemplo trae sus datos de postulación ficticios y no hay requisitos con dato faltante', () => {
  const estados = evaluarRequisitos(FAMILIA_EJEMPLO).map(r => r.estado)
  expect(estados).not.toContain('falta_dato')
  expect(estados).toContain('cumple')
  expect(FAMILIA_EJEMPLO.postulacion.tramoRSH).not.toBeNull()
})

test('los datos del ejemplo se ven sin consentimiento, los de una familia real no', () => {
  expect(conConsentimiento(FAMILIA_EJEMPLO, SIN_CONSENTIMIENTO)).toBe(FAMILIA_EJEMPLO)
  const propia = { ...FAMILIA_EJEMPLO, hogarNombre: 'Otro lugar', postulacion: { ...FAMILIA_EJEMPLO.postulacion, tramoRSH: 60 } }
  expect(conConsentimiento(propia, SIN_CONSENTIMIENTO).postulacion).toEqual(FICHA_VACIA.postulacion)
})

test('los requisitos se explican en lenguaje cotidiano: la cita legal queda en la fuente', () => {
  for (const r of Object.values(CATALOGO_REQUISITOS)) expect(r.texto).not.toMatch(/Res\. Ex\.|artículo \d|sectores medios sobre/)
  expect(AVISO_PRIORIDAD.texto).not.toMatch(/Res\. Ex\./)
  expect(AVISO_PRIORIDAD.fuenteUrl).toContain('diariooficial')
})

test('la portada solo pide la lista de proyectos para contar, no todos los datos', async () => {
  const pedidos: string[] = []
  const f = (async (u: string) => { pedidos.push(u); return Response.json([{ viviendas: 100 }, { viviendas: 50 }]) }) as unknown as typeof fetch
  expect(await contarProyectos(f)).toEqual({ proyectos: 2, viviendas: 150 })
  expect(pedidos).toEqual(['/data/proyectos.json'])
  expect(await contarProyectos((async () => new Response('', { status: 500 })) as unknown as typeof fetch)).toBeNull()
})

test('el mapa y los datos pesados no se cargan en la portada', () => {
  const app = leer('src/App.tsx')
  expect(app).toMatch(/paso !== 'modo'[\s\S]*cargarDatos/)
  expect(leer('src/components/mapa/MapaLazy.tsx')).toContain("import('./Mapa')")
  for (const f of ['proyectos/Proyectos', 'formulario/Formulario', 'comparar/VistaBarrio', 'voz/Conversacion']) {
    expect(leer(`src/components/${f}.tsx`)).toContain("mapa/MapaLazy'")
  }
})

test('el consentimiento muestra dos líneas y el resto va en el detalle, y dice por qué el botón está apagado', () => {
  const t = leer('src/components/datos/Consentir.tsx')
  expect(t).toContain('resumen.slice(0, 2)')
  expect(t).toContain('Marca la casilla')
})

test('«Tu ficha» agrupa los requisitos bajo un resumen', () => {
  expect(leer('src/components/siguiente/Requisitos.tsx')).toMatch(/<details/)
  expect(leer('src/components/inicio/Inicio.tsx')).not.toContain('Prototipo independiente')
})

test('teclado: flechas en las opciones, Escape y aria-controls en el menú, foco y título al cambiar de paso', () => {
  expect(leer('src/components/inicio/Inicio.tsx')).toMatch(/ArrowDown/)
  expect(leer('src/components/inicio/Inicio.tsx')).toMatch(/tabIndex=\{/)
  const cab = leer('src/components/comun/Cabecera.tsx')
  expect(cab).toContain('Escape')
  expect(cab).toContain('aria-controls')
  const app = leer('src/App.tsx')
  expect(app).toContain('document.title')
  expect(app).toMatch(/\.focus\(/)
})

test('mapa: marcadores fuera del orden de tabulación, área táctil de 44 px y textos en español', () => {
  const m = leer('src/components/mapa/Mapa.tsx')
  expect(m).toContain('tabIndex = -1')
  expect(m).toContain("'Map.Title': 'Mapa'")
  expect(m).toContain("'NavigationControl.ZoomIn': 'Acercar'")
  expect(leer('src/estilos.css')).toMatch(/\.marca::after/)
})

test('encabezados: Comparar tiene h1 y el pie no salta de nivel', () => {
  expect(leer('src/components/comparar/Comparar.tsx')).toMatch(/<h1>Comparar/)
  expect(leer('src/components/datos/TusDatos.tsx')).not.toContain('<h3>')
})

test('contraste: bordes de campos y barras por encima de 3:1 y enlaces con área táctil', () => {
  const css = leer('src/estilos.css')
  expect(css).not.toContain('#93a79c')
  expect(css).not.toContain('#8ca096')
  expect(css).not.toContain('#9aaba1')
  expect(css).toMatch(/\.requisito a[^{]*\{[^}]*min-height: 24px/)
})

test('la ficha del ejemplo no muestra «Sin dato» donde el dato no aplica', async () => {
  const { valoresDeclarados } = await import('../lib/pasos')
  const v = Object.fromEntries(valoresDeclarados(FAMILIA_EJEMPLO))
  expect(Object.values(v)).not.toContain('Sin dato')
  expect(v['Ahorro al obtener el subsidio']).toBe('No aplica')
  const vacia = Object.fromEntries(valoresDeclarados(FICHA_VACIA))
  expect(vacia['Ahorro al obtener el subsidio']).toBe('Sin dato')
})

test('los datos sin declarar se agrupan en un solo mensaje cuando son tres o más', async () => {
  const { agruparValores } = await import('../lib/pasos')
  const g = agruparValores([['Tramo', '60%'], ['Ahorro', 'Sin dato'], ['Cédula', 'Sin dato'], ['Clave', 'Sin dato']])
  expect(g.declarados).toEqual([['Tramo', '60%']])
  expect(g.pendientes).toEqual(['Ahorro', 'Cédula', 'Clave'])
  const poco = agruparValores([['Tramo', '60%'], ['Ahorro', 'Sin dato']])
  expect(poco.pendientes).toEqual([])
  expect(poco.declarados).toHaveLength(2)
})

test('cada requisito tiene una línea corta y la explicación larga queda aparte', () => {
  for (const r of Object.values(CATALOGO_REQUISITOS)) {
    expect(r.corto.length).toBeGreaterThan(10)
    expect(r.corto.length).toBeLessThanOrEqual(70)
    expect(r.corto).not.toBe(r.texto)
  }
  const lista = evaluarRequisitos(FAMILIA_EJEMPLO)
  expect(lista.every(r => r.corto && r.texto)).toBe(true)
  const c = leer('src/components/siguiente/Requisitos.tsx')
  expect(c).toContain('r.corto')
  expect(c).toMatch(/<details className="mas"/)
})

test('«Tus siguientes pasos» va antes de los requisitos en la ficha', () => {
  const q = leer('src/components/siguiente/QueHago.tsx')
  expect(q.indexOf('Tus siguientes pasos')).toBeGreaterThan(0)
  expect(q.indexOf('Tus siguientes pasos')).toBeLessThan(q.indexOf('<Requisitos'))
  expect(q).toContain('agruparValores')
})

test('quien se arrepiente de voz o chat puede pasar al formulario desde el aviso y desde el consentimiento', () => {
  expect(leer('src/components/subsidio/Subsidio.tsx')).toContain('onFormulario')
  expect(leer('src/components/subsidio/Subsidio.tsx')).toContain('Mejor uso el formulario')
  expect(leer('src/components/voz/Conversacion.tsx')).toContain('Mejor uso el formulario')
  expect(leer('src/App.tsx')).toMatch(/onFormulario=\{\(\) => \{ setModo\('formulario'\)/)
})

test('la elección de cómo contar el día a día avisa que el subsidio es un formulario corto primero', () => {
  const i = leer('src/components/inicio/Inicio.tsx')
  expect(i).toContain('¿Cómo quieres contarnos tu día a día?')
  expect(i).toContain('Primero revisamos tu subsidio con un formulario corto')
  expect(i).not.toContain('contarnos de tu familia')
  expect(leer('src/components/subsidio/Subsidio.tsx')).toContain('para contar tu día a día, y eso viene después. Primero, el subsidio.')
})

test('«Horas ganadas»: la portada tiene la cifra del ejemplo como héroe, sin tarjeta flotante ni pasos en píldoras', async () => {
  const { HORAS_EJEMPLO } = await import('../lib/ejemplo')
  expect(HORAS_EJEMPLO.horas).toBe(316)
  expect(HORAS_EJEMPLO.hoy.length).toBe(2)
  expect(HORAS_EJEMPLO.alla.length).toBe(2)
  const i = leer('src/components/inicio/Inicio.tsx')
  expect(i).toContain('HORAS_EJEMPLO')
  expect(i).toContain('hero-horas')
  expect(i).not.toContain('vista-previa')
  expect(i).not.toContain('className="tira"')
  expect(i).not.toMatch(/<em>/)
  expect(i).toContain('Ejemplo con una familia ficticia')
})

test('forma: radios chicos, tarjetas planas con filete, documento con borde y sello, cifras tabulares', () => {
  const css = leer('src/estilos.css')
  expect(css).toMatch(/\.tarjeta \{[^}]*border-top: 2px solid var\(--carbon\)/)
  expect(css).toMatch(/\.tarjeta\.documento/)
  expect(css).toMatch(/font-variant-numeric: tabular-nums/)
  expect(css).toMatch(/\.maplibregl-canvas \{[^}]*saturate/)
  expect(css).not.toMatch(/\.tarjeta \{[^}]*border-radius: 1\.25rem/)
  expect(leer('src/components/siguiente/QueHago.tsx')).toContain('tarjeta documento')
  expect(leer('src/components/siguiente/Requisitos.tsx')).toContain('tarjeta documento')
})

test('Comparar: cifra grande y barras del día más gruesas, cifras en lista con filetes', () => {
  const css = leer('src/estilos.css')
  expect(css).toMatch(/\.titular h2 span \{[^}]*display: block/)
  expect(css).toMatch(/\.riel \{[^}]*height: 2[0-9]px/)
  expect(css).toMatch(/\.cifras \{[^}]*grid-template-columns: 1fr/)
})
