import { recorridosDirectos } from '../../lib/directo'
import { enRM } from '../../lib/lugares'
import type { Ruta } from '../env'

const directo: Ruta = async (req, env) => {
  const q = new URL(req.url).searchParams
  const punto = (a: string, b: string) => ({ lat: Number(q.get(a) || NaN), lon: Number(q.get(b) || NaN) })
  const o = punto('lat', 'lon'), d = punto('dlat', 'dlon')
  if (!enRM(o) || !enRM(d)) return Response.json({ error: 'punto fuera de la Región Metropolitana' }, { status: 400 })
  return Response.json({ recorridos: await recorridosDirectos(o, d, env.CROMA_API_KEY) })
}

export default directo
