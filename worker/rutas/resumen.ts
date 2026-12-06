import { redactar, resumenPlantilla } from '../../lib/resumen'
import type { EscenarioMinimo } from '../../lib/tipos'
import type { Ruta } from '../env'

const cifra = (v: unknown) => v === null || (typeof v === 'number' && Number.isFinite(v))
function escenarioValido(v: unknown): v is EscenarioMinimo {
  const e = v as Partial<EscenarioMinimo> | null
  return !!e && typeof e === 'object' && typeof e.nombre === 'string' && e.nombre.length <= 80 && cifra(e.costoMoverseMes) && cifra(e.horasMes)
}

const resumen: Ruta = async (req, env) => {
  if (req.method !== 'POST') return Response.json({ error: 'usa POST' }, { status: 405 })
  const texto = await req.text()
  if (texto.length > 8000) return Response.json({ error: 'cuerpo demasiado grande' }, { status: 413 })
  let cuerpo: { hoy?: unknown; otro?: unknown } | null = null
  try { cuerpo = JSON.parse(texto) } catch { /* cuerpo ilegible: se responde 400 abajo */ }
  if (!escenarioValido(cuerpo?.hoy) || !escenarioValido(cuerpo?.otro)) return Response.json({ error: 'faltan los escenarios' }, { status: 400 })
  return Response.json(await redactar(resumenPlantilla(cuerpo.hoy, cuerpo.otro), env))
}

export default resumen
