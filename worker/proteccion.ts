// Protege los créditos de Croma, Velum y ElevenLabs: límite de uso por IP y caché de consultas repetidas.
import type { Env, Limitador } from './env'

const TTL_S = 86_400

// Sin el binding (pruebas o desarrollo local) no se limita nada.
export async function permitido(limitador: Limitador | undefined, req: Request, ruta: string): Promise<boolean> {
  if (!limitador) return true
  const ip = req.headers.get('cf-connecting-ip') ?? 'sin-ip'
  try {
    return (await limitador.limit({ key: `${ruta}:${ip}` })).success
  } catch {
    return true // si el límite falla, el servicio sigue: no es motivo para caer
  }
}

export const demasiadas = (): Response =>
  Response.json({ error: 'demasiadas consultas, espera un minuto' }, { status: 429, headers: { 'Retry-After': '60' } })

export const redondear = (n: string | null, decimales = 4): string => {
  const v = Number(n ?? NaN)
  return Number.isFinite(v) ? v.toFixed(decimales) : ''
}

// Memoria de cada instancia del Worker: la Cache API de Cloudflare no actúa en *.workers.dev, así que esto
// es lo que ahorra consultas allí. Se pierde al reiniciarse la instancia; es un ahorro, no una garantía.
const MAX_ENTRADAS = 500
const memoria = new Map<string, { valor: unknown; vence: number }>()
export const vaciarMemoria = (): void => memoria.clear()

function recordar(clave: string, valor: unknown): void {
  if (memoria.size >= MAX_ENTRADAS) memoria.delete(memoria.keys().next().value as string)
  memoria.set(clave, { valor, vence: Date.now() + TTL_S * 1000 })
}

// `clave` es una URL ficticia: las mismas coordenadas redondeadas (≈ 11 m) comparten respuesta.
// Solo se guarda lo que `completa` da por bueno: una respuesta degradada por un servicio caído no se repite.
export async function conCache<T>(clave: string, producir: () => Promise<T>, completa: (v: T) => boolean): Promise<T> {
  const propio = memoria.get(clave)
  if (propio && propio.vence > Date.now()) return propio.valor as T
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default
  const llave = new Request(`https://cache.interno/${clave}`)
  if (cache) {
    try {
      const guardado = await cache.match(llave)
      if (guardado) { const v = (await guardado.json()) as T; recordar(clave, v); return v }
    } catch { /* caché no disponible: se consulta de nuevo */ }
  }
  const valor = await producir()
  if (completa(valor)) {
    recordar(clave, valor)
    if (cache) {
      try { await cache.put(llave, Response.json(valor, { headers: { 'Cache-Control': `max-age=${TTL_S}` } })) } catch { /* no se pudo guardar */ }
    }
  }
  return valor
}

export const registrar = (servicio: string, detalle: unknown): void => console.warn(`[degradado] ${servicio}`, detalle)
export type { Env }
