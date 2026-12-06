import { buscarLugares } from '../../lib/lugares'
import type { Ruta } from '../env'

const lugares: Ruta = async (req, env) =>
  Response.json({ candidatos: await buscarLugares(new URL(req.url).searchParams.get('q') ?? '', env.CROMA_API_KEY) })

export default lugares
