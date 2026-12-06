// Secretos del Worker. En local salen de `.env`; publicados, de `wrangler secret put`.
// Binding de Cloudflare Rate Limiting.
export type Limitador = { limit: (o: { key: string }) => Promise<{ success: boolean }> }

export type Env = {
  LIMITE_API?: Limitador
  LIMITE_COSTOSO?: Limitador
  CROMA_API_KEY?: string
  ELEVENLABS_API_KEY?: string
  ELEVENLABS_AGENT_ID?: string
  VELUM_API_KEY?: string
  VELUM_BASE_URL?: string
  VELUM_MODEL?: string
}

export type Ruta = (req: Request, env: Env) => Promise<Response>

