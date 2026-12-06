// Todo lo que la vista pide fuera del navegador. Ninguna función lanza por un servicio caído.
import type { Datos } from './comparar'
import { entornoBasico } from './entorno'
import type { Candidato } from './lugares'
import { prepararRed, type RedCruda } from './red'
import { resumenPlantilla } from './resumen'
import type { Entorno, EscenarioMinimo, Escenario, Punto } from './tipos'

// Los datos estáticos sí lanzan: sin ellos no hay app y la vista debe avisarlo.
export async function cargarDatos(fetcher: typeof fetch = fetch): Promise<Datos> {
  const [proyectos, precios, salud, colegios, fuentes] = await Promise.all(['proyectos', 'precios', 'salud', 'colegios', 'fuentes'].map(async n => {
    const r = await fetcher(`/data/${n}.json`)
    if (!r.ok) throw new Error(`no se pudo cargar ${n}`)
    return r.json()
  }))
  // La red es opcional: sin ella los viajes se estiman en línea recta y la pantalla lo dice.
  const cruda = await pedir<RedCruda>('/data/red.json', fetcher)
  return { proyectos, precios, salud, colegios, fuentes, red: cruda ? prepararRed(cruda) : undefined }
}

// La portada solo necesita saber cuántos proyectos hay: no baja la red, los colegios ni el mapa.
export async function contarProyectos(fetcher: typeof fetch = fetch): Promise<{ proyectos: number; viviendas: number; ds49: number; comunas: number } | null> {
  const lista = await pedir<{ viviendas: number; programa?: string; comuna?: string }[]>('/data/proyectos.json', fetcher)
  return lista ? { proyectos: lista.length, viviendas: lista.reduce((a, p) => a + p.viviendas, 0), ds49: lista.filter(p => p.programa === 'DS49').length,
    comunas: new Set(lista.map(p => p.comuna).filter(Boolean)).size } : null
}

async function pedir<T>(url: string, fetcher: typeof fetch, init?: RequestInit): Promise<T | null> {
  try {
    const r = await fetcher(url, init)
    return r.ok ? ((await r.json()) as T) : null
  } catch {
    return null
  }
}

export async function entornoDe(p: Punto, datos: Pick<Datos, 'salud' | 'colegios'>, fetcher: typeof fetch = fetch): Promise<Entorno> {
  const vivo = await pedir<Pick<Entorno, 'paradero' | 'metro' | 'riesgo' | 'fueraDeRed'>>(`/api/entorno?lat=${p.lat}&lon=${p.lon}`, fetcher)
  return { ...entornoBasico(p, datos), paradero: vivo?.paradero ?? null, metro: vivo?.metro ?? null, riesgo: vivo?.riesgo ?? null, fueraDeRed: vivo?.fueraDeRed ?? false }
}

export async function buscarLugaresApi(q: string, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  return (await pedir<{ candidatos: Candidato[] }>(`/api/lugares?q=${encodeURIComponent(q)}`, fetcher))?.candidatos ?? []
}

export async function pedirResumen(hoy: Escenario, otro: Escenario, fetcher: typeof fetch = fetch): Promise<{ texto: string; origen: 'modelo' | 'plantilla' }> {
  // Solo lo que el texto necesita: horarios, lugares y entorno no salen de este equipo.
  const minimo = (e: Escenario): EscenarioMinimo => ({ nombre: e.nombre, costoMoverseMes: e.costoMoverseMes, horasMes: e.horasMes })
  const r = await pedir<{ texto: string; origen: 'modelo' | 'plantilla' }>('/api/resumen', fetcher,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hoy: minimo(hoy), otro: minimo(otro) }) })
  return r ?? { texto: resumenPlantilla(hoy, otro), origen: 'plantilla' }
}

// null = sin dato. La lista no garantiza el sentido del recorrido.
export async function directoEntre(o: Punto, d: Punto, fetcher: typeof fetch = fetch): Promise<string[] | null> {
  return (await pedir<{ recorridos: string[] | null }>(`/api/directo?lat=${o.lat}&lon=${o.lon}&dlat=${d.lat}&dlon=${d.lon}`, fetcher))?.recorridos ?? null
}

export async function urlVoz(fetcher: typeof fetch = fetch): Promise<string | null> {
  return (await pedir<{ url: string }>('/api/voz/sesion', fetcher))?.url ?? null
}
