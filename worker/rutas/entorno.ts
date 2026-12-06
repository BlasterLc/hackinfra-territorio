import { paraderosCerca } from '../../lib/croma'
import { enRM } from '../../lib/lugares'
import { riesgoEn } from '../../lib/riesgo'
import { conCache, redondear } from '../proteccion'
import type { Ruta } from '../env'

const entorno: Ruta = async (req, env) => {
  const q = new URL(req.url).searchParams
  const p = { lat: Number(q.get('lat') || NaN), lon: Number(q.get('lon') || NaN) }
  if (!enRM(p)) return Response.json({ error: 'punto fuera de la Región Metropolitana' }, { status: 400 })
  const cuerpo = await conCache(`entorno/${redondear(q.get('lat'))}/${redondear(q.get('lon'))}`, async () => {
    const [transporte, riesgo] = await Promise.all([paraderosCerca(p, env.CROMA_API_KEY), riesgoEn(p)])
    return { ...transporte, riesgo }
  }, c => c.riesgo !== null && (c.fueraDeRed === true || c.paradero !== null || c.metro !== null))
  return Response.json(cuerpo)
}

export default entorno
