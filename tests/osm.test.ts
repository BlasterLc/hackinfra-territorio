import { expect, test, vi } from 'vitest'
import { buscarEnOsm, quitarNumero, redondear } from '../lib/osm'

const responde = (cuerpo: unknown, status = 200) => vi.fn(async () => Response.json(cuerpo, { status })) as unknown as typeof fetch
const caido = vi.fn(async () => { throw new Error('red') }) as unknown as typeof fetch

test.each([
  ['Av. Santa Rosa 1234, La Granja', 'Av. Santa Rosa, La Granja'],
  ['Santa Rosa 1234', 'Santa Rosa'],
  ['Avenida 5 de Abril, Estación Central', 'Avenida 5 de Abril, Estación Central'],
  ['Calle 21 de Mayo', 'Calle 21 de Mayo'],
  ['Los Leones #456, Providencia', 'Los Leones, Providencia'],
])('quita el número exacto de «%s»', (q, esperado) => { expect(quitarNumero(q)).toBe(esperado) })

test('el punto se redondea a unos 100 m', () => {
  expect(redondear({ lat: -33.456789, lon: -70.654321 })).toEqual({ lat: -33.457, lon: -70.654 })
})

test('consulta a Nominatim solo en la RM, sin número y con un cliente genérico', async () => {
  const f = responde([])
  await buscarEnOsm('Av. Santa Rosa 1234, La Granja', f)
  const [url, init] = (f as unknown as ReturnType<typeof vi.fn>).mock.calls[0] as [string, RequestInit]
  const u = new URL(url)
  expect(u.hostname).toBe('nominatim.openstreetmap.org')
  expect(u.searchParams.get('q')).toBe('Av. Santa Rosa, La Granja')
  expect(u.searchParams.get('countrycodes')).toBe('cl')
  expect(u.searchParams.get('bounded')).toBe('1')
  expect(u.searchParams.get('viewbox')).toBeTruthy()
  expect(JSON.stringify(init.headers)).toMatch(/donde-puedo-vivir/)
  expect(JSON.stringify(init.headers)).not.toMatch(/@/)
})

test('devuelve calle y comuna, sin número, con el punto redondeado y dentro de la RM', async () => {
  const f = responde([
    { name: '', lat: '-33.5123456', lon: '-70.6412345', address: { road: 'Avenida Santa Rosa', house_number: '1234', city_district: 'La Granja' } },
    { name: 'Colegio Los Aromos', lat: '-33.52', lon: '-70.65', address: { road: 'Los Aromos', municipality: 'La Pintana' } },
    { name: 'Concepción', lat: '-36.82', lon: '-73.05', address: { city: 'Concepción' } },
  ])
  const r = await buscarEnOsm('santa rosa', f)
  expect(r.map(c => c.nombre)).toEqual(['Avenida Santa Rosa, La Granja', 'Colegio Los Aromos, La Pintana'])
  expect(r[0].punto).toEqual({ lat: -33.512, lon: -70.641 })
  expect(r.every(c => !/\d{3,}/.test(c.nombre))).toBe(true)
})

test('vacía, error de red o respuesta mala: sin candidatos', async () => {
  const f = responde([])
  expect(await buscarEnOsm('  ', f)).toEqual([])
  expect(f).not.toHaveBeenCalled()
  expect(await buscarEnOsm('x', caido)).toEqual([])
  expect(await buscarEnOsm('x', responde({}, 500))).toEqual([])
  expect(await buscarEnOsm('x', responde({ error: 1 }))).toEqual([])
})

test('se combinan paraderos y calles: primero Red, sin repetir y hasta cinco', async () => {
  const { combinarCandidatos } = await import('../lib/osm')
  const c = (nombre: string) => ({ nombre, punto: { lat: -33.4, lon: -70.6 } })
  const r = combinarCandidatos([c('Metro Pajaritos'), c('Santa Rosa')], [c('santa rosa'), c('Av. Pajaritos, Maipú'), c('A'), c('B'), c('C')])
  expect(r.map(x => x.nombre)).toEqual(['Metro Pajaritos', 'Santa Rosa', 'Av. Pajaritos, Maipú', 'A', 'B'])
})

test('el lugar elegido queda escrito en el campo y el aviso dice qué se consulta', async () => {
  const { readFileSync } = await import('node:fs')
  const l = readFileSync('src/components/formulario/Lugar.tsx', 'utf8')
  expect(l).not.toContain('chip cumple')
  expect(l).toContain("useEffect(() => { setTexto(actual ?? '') }, [actual])")
  expect(l).toContain('setTexto(c.nombre)')
  expect(readFileSync('src/components/formulario/Formulario.tsx', 'utf8')).toContain('OpenStreetMap')
  expect(readFileSync('lib/textos-datos.ts', 'utf8')).toContain('OpenStreetMap')
})
