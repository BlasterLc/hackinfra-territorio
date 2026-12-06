import type { Env, Ruta } from './env'
import directo from './rutas/directo'
import entorno from './rutas/entorno'
import lugares from './rutas/lugares'
import resumen from './rutas/resumen'
import voz from './rutas/voz'

const RUTAS: Record<string, Ruta> = {
  '/api/entorno': entorno,
  '/api/directo': directo,
  '/api/lugares': lugares,
  '/api/voz/sesion': voz,
  '/api/resumen': resumen,
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const ruta = RUTAS[new URL(req.url).pathname]
    return ruta ? ruta(req, env) : Response.json({ error: 'no existe' }, { status: 404 })
  },
}
