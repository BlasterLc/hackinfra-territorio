import type { Env, Limitador, Ruta } from './env'
import { demasiadas, permitido } from './proteccion'
import directo from './rutas/directo'
import entorno from './rutas/entorno'
import lugares from './rutas/lugares'
import resumen from './rutas/resumen'
import voz from './rutas/voz'

type Entrada = { ruta: Ruta; limite: (env: Env) => Limitador | undefined }
const api = (env: Env) => env.LIMITE_API
const costoso = (env: Env) => env.LIMITE_COSTOSO // gasta créditos de pago: voz y modelo

const RUTAS: Record<string, Entrada> = {
  '/api/entorno': { ruta: entorno, limite: api },
  '/api/directo': { ruta: directo, limite: api },
  '/api/lugares': { ruta: lugares, limite: api },
  '/api/voz/sesion': { ruta: voz, limite: costoso },
  '/api/resumen': { ruta: resumen, limite: costoso },
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(req.url)
    const entrada = RUTAS[pathname]
    if (!entrada) return Response.json({ error: 'no existe' }, { status: 404 })
    if (!(await permitido(entrada.limite(env), req, pathname))) return demasiadas()
    return entrada.ruta(req, env)
  },
}
