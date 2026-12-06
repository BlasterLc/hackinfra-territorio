// Revisión rápida antes de presentar: node scripts/verificar.mjs [url]
const base = (process.argv[2] ?? 'https://donde-puedo-vivir.donde-puedo-vivir.workers.dev').replace(/\/$/, '')
const casa = 'lat=-33.4255&lon=-70.744'
const esc = { nombre: 'X', costoMoverseMes: 30000, horasMes: 40 }
const pruebas = [
  ['portada', '/', r => r.status === 200],
  ['página /serviu', '/serviu', r => r.status === 200],
  ['datos de proyectos', '/data/proyectos.json', async r => Array.isArray(await r.json())],
  ['entorno (Croma + Minvu)', `/api/entorno?${casa}`, async r => { const j = await r.json(); return j.paradero !== null && Array.isArray(j.riesgo) }],
  ['fuera de la RM', '/api/entorno?lat=0&lon=0', r => r.status === 400],
  ['lugares (Croma)', '/api/lugares?q=metro%20la%20cisterna', async r => (await r.json()).candidatos.length > 0],
  ['recorridos directos', `/api/directo?${casa}&dlat=-33.443&dlon=-70.654`, async r => Array.isArray((await r.json()).recorridos)],
  ['voz (ElevenLabs)', '/api/voz/sesion', async r => String((await r.json()).url).startsWith('wss://')],
  ['resumen (Velum)', '/api/resumen', async r => (await r.json()).origen === 'modelo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ hoy: esc, otro: esc }) }],
]
let fallas = 0
for (const [nombre, ruta, ok, init] of pruebas) {
  const t = Date.now()
  let bien = false, nota = ''
  try { bien = await ok(await fetch(base + ruta, { ...init, signal: AbortSignal.timeout(25000) })) } catch (e) { nota = String(e) }
  if (!bien) fallas++
  console.log(`${bien ? 'OK   ' : 'FALLA'} ${nombre} (${Date.now() - t} ms) ${nota}`)
}
console.log(fallas ? `\n${fallas} con falla` : '\nTodo en orden')
process.exit(fallas ? 1 : 0)
