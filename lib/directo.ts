import { buscarParadas } from './croma'
import type { Punto } from './tipos'

// Recorridos que pasan a 800 m de ambos puntos. No confirma el sentido. null = sin dato.
export async function recorridosDirectos(o: Punto, d: Punto, llave: string | undefined, fetcher: typeof fetch = fetch): Promise<string[] | null> {
  const cerca = (p: Punto) => buscarParadas({ latitude: p.lat, longitude: p.lon, radius_m: 800, per_page: 50 }, llave, fetcher)
  const [a, b] = await Promise.all([cerca(o), cerca(d)])
  if (!a || !b) return null
  const destino = new Set(b.flatMap(s => s.route_codes ?? []))
  return [...new Set(a.flatMap(s => s.route_codes ?? []))].filter(c => destino.has(c)).sort()
}
