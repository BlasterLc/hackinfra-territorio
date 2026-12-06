import type { Ruta } from '../env'

// Entrega una URL firmada para conversar con el agente sin exponer la llave.
const voz: Ruta = async (_req, env) => {
  if (!env.ELEVENLABS_API_KEY || !env.ELEVENLABS_AGENT_ID) return Response.json({ error: 'voz no configurada' }, { status: 503 })
  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${encodeURIComponent(env.ELEVENLABS_AGENT_ID)}`,
      { headers: { 'xi-api-key': env.ELEVENLABS_API_KEY }, signal: AbortSignal.timeout(8000) })
    const url = ((await r.json()) as { signed_url?: string }).signed_url
    return r.ok && url ? Response.json({ url }) : Response.json({ error: 'voz no disponible' }, { status: 502 })
  } catch {
    return Response.json({ error: 'voz no disponible' }, { status: 502 })
  }
}

export default voz
