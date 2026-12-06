// Secretos del Worker. En local salen de `.env`; publicados, de `wrangler secret put`.
export type Env = {
  CROMA_API_KEY?: string
  ELEVENLABS_API_KEY?: string
  ELEVENLABS_AGENT_ID?: string
  VELUM_API_KEY?: string
  VELUM_BASE_URL?: string
  VELUM_MODEL?: string
}

export type Ruta = (req: Request, env: Env) => Promise<Response>

export const pendiente: Ruta = async () => Response.json({ error: 'pendiente' }, { status: 501 })
