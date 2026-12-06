import { buscarLugares, limpiarConsulta } from '../../lib/lugares'
import { buscarEnOsm, combinarCandidatos } from '../../lib/osm'
import { conCache } from '../proteccion'
import type { Ruta } from '../env'

// Sube al cambiar cómo se interpretan o filtran las direcciones: la caché guarda 24 h y repetiría respuestas viejas.
const VERSION_BUSQUEDA = 'v2'

const lugares: Ruta = async (req, env) => {
  const q = new URL(req.url).searchParams.get('q') ?? ''
  const clave = encodeURIComponent(limpiarConsulta(q).slice(0, 80).toLowerCase())
  const candidatos = clave ? await conCache(`lugares/${VERSION_BUSQUEDA}/${clave}`, async () => combinarCandidatos(...(await Promise.all([buscarLugares(q, env.CROMA_API_KEY), buscarEnOsm(q)]))), c => c.length > 0) : []
  return Response.json({ candidatos })
}

export default lugares
