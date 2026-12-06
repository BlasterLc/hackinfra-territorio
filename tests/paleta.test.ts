import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { barrasResultado } from '../lib/barras'
import { tipoRecorrido } from '../lib/formato'

const leer = (p: string) => readFileSync(p, 'utf8')
const css = leer('src/estilos.css')
const raiz = css.slice(css.indexOf(':root'), css.indexOf('}', css.indexOf(':root')))
const v = (n: string) => { const m = raiz.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`)); if (!m) throw new Error(`falta --${n}`); return m[1] }
const lum = (h: string) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const razon = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

test.each([
  ['tinta', 'fondo', 4.5], ['tinta', 'blanco', 4.5], ['suave', 'fondo', 4.5], ['suave', 'blanco', 4.5], ['suave', 'gris', 4.5],
  ['gana-texto', 'gana-fondo', 4.5], ['pierde-texto', 'pierde-fondo', 4.5], ['gana', 'blanco', 4.5], ['pierde', 'blanco', 4.5],
  ['tinta', 'marca-a', 4.5], ['tinta', 'marca-b', 4.5], ['foco', 'fondo', 3], ['neutro', 'fondo', 3],
] as const)('contraste AA: %s sobre %s ≥ %s', (a, b, min) => { expect(razon(v(a), v(b))).toBeGreaterThanOrEqual(min) })

test('la paleta es fría y neutra: ya no quedan crema, negro cálido, ámbar ni terracota', () => {
  expect(v('fondo')).toBe('#f6f7f9')
  expect(v('tinta')).toBe('#0f1b2d')
  for (const viejo of ['#faf6ef', '#1c1713', '#ffcf70', '#c63b12', '#efe8dc', '#e4dccf', '#5e544a', '#fff3d6', '#fff0d6', '#fff1e6', '#fdf0cf', '#ecd08f', '#f1d9b8', '#fde4dc', '#7a6d60', '#4a4036', '#8d8277'])
    expect(css.toLowerCase(), viejo).not.toContain(viejo)
  expect(css).not.toMatch(/var\(--(ambar|naranja)\)/)
  expect(leer('src/components/mapa/Mapa.tsx')).not.toContain('#c63b12')
})

test('el degradado de la marca solo está en el llamado de la portada; los demás botones principales son de tinta', () => {
  const lineas = css.split('\n').filter(l => /marca-a|marca-b/.test(l) && !/^\s*--/.test(l))
  expect(lineas.length).toBeGreaterThan(0)
  for (const l of lineas) expect(l, l).toMatch(/\.llamado/)
  expect(css).toMatch(/\.principal \{[^}]*background: var\(--carbon\)[^}]*color: #fff/)
})

test('la alerta del dictado se distingue del fondo y «Mejor uso el formulario» es un botón con borde', () => {
  expect(css).toMatch(/\.tarjeta\.aviso[^{]*\{[^}]*background: var\(--blanco\)/)
  expect(css).toMatch(/\.tarjeta\.aviso[^{]*\{[^}]*border-left: 4px solid var\(--carbon\)/)
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).not.toMatch(/className="enlace"[^>]*onClick=\{onFormulario\}/)
  expect(s).toMatch(/<button type="button" onClick=\{onFormulario\}>Mejor uso el formulario<\/button>/)
})

test('verde azulado y rojo solo cuentan tiempo o plata: la etiqueta Allá no los usa', () => {
  expect(css).not.toMatch(/\.alla[^{]*\{[^}]*(var\(--gana|var\(--pierde)/)
  expect(css).toMatch(/\.resumen-dia\.mejora b \{[^}]*var\(--gana-texto\)/)
  expect(css).toMatch(/\.resumen-dia\.peor b \{[^}]*var\(--pierde-texto\)/)
  expect(css).toMatch(/\.marca\.mejora \{[^}]*var\(--gana\)/)
  expect(css).toMatch(/\.marca\.peor \{[^}]*var\(--pierde\)/)
})

test('barrasResultado: Hoy neutro, el color de Allá lo pone el resultado', () => {
  const [hoy, alla] = barrasResultado(69.4, 41.2)
  expect(hoy).toMatchObject({ etiqueta: 'Hoy', valor: '69 h al mes', pct: 100, tono: 'neutro' })
  expect(alla).toMatchObject({ etiqueta: 'Allá', valor: '41 h al mes', tono: 'gana' })
  expect(alla.pct).toBeCloseTo(59.4, 0)
  expect(barrasResultado(40, 70)[1].tono).toBe('pierde')
  expect(barrasResultado(40.2, 39.8)[1].tono).toBe('neutro')
  const sin = barrasResultado(null, 30)
  expect(sin[0]).toMatchObject({ valor: 'Sin dato', pct: null, tono: 'neutro' })
  expect(sin[1].tono).toBe('neutro')
})

test('Comparar reemplaza la losa de cifra gigante por dos barras y una frase', () => {
  const c = leer('src/components/comparar/Comparar.tsx')
  expect(c).toContain('barrasResultado')
  expect(c).toContain('className="barras-resultado"')
  expect(c).not.toContain('<h2><span>{t.destacado}</span>')
  expect(css).not.toMatch(/\.titular \{[^}]*background: var\(--carbon\)/)
  expect(css).not.toMatch(/\.titular h2 span \{[^}]*clamp\(2\.8rem/)
  expect(css).not.toMatch(/\.banda \{[^}]*background: var\(--carbon\)/)
  expect(css).toMatch(/\.barra\.gana i \{[^}]*var\(--gana\)/)
  expect(css).toMatch(/\.barra\.pierde i \{[^}]*var\(--pierde\)/)
})

test('los recorridos se muestran como chips: metro por su forma, buses neutros', () => {
  expect(tipoRecorrido('L5')).toBe('metro')
  expect(tipoRecorrido('L4A')).toBe('metro')
  expect(tipoRecorrido('J07')).toBe('bus')
  expect(tipoRecorrido('315e')).toBe('bus')
  expect(leer('src/components/comparar/Recorridos.tsx')).toContain('className={`recorrido ${tipoRecorrido(')
  expect(leer('src/components/comparar/LineaDia.tsx')).toContain('<Recorridos')
  expect(leer('src/components/comparar/Comparar.tsx')).toContain('<Recorridos')
  expect(css).toMatch(/\.recorrido\.metro/)
})

test('la ficha, el aviso y la prioridad usan el mismo sistema, sin amarillo ni terracota', () => {
  expect(css).toMatch(/\.tarjeta\.aviso[^{]*\{[^}]*border: 1px solid var\(--linea\)/)
  expect(css).not.toMatch(/\.aviso \{[^}]*#fff3d6/)
})
