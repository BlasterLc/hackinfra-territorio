import { buscarLugares, limpiarConsulta } from '../../lib/lugares'
import { buscarEnOsm, combinarCandidatos } from '../../lib/osm'
import { conCache } from '../proteccion'
import type { Ruta } from '../env'

const lugares: Ruta = async (req, env) => {
  const q = new URL(req.url).searchParams.get('q') ?? ''
  const clave = encodeURIComponent(limpiarConsulta(q).slice(0, 80).toLowerCase())
  const candidatos = clave ? await conCache(`lugares/${clave}`, async () => combinarCandidatos(...(await Promise.all([buscarLugares(q, env.CROMA_API_KEY), buscarEnOsm(q)]))), c => c.length > 0) : []
  return Response.json({ candidatos })
}

export default lugares
