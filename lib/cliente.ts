// Todo lo que la vista pide fuera del navegador. Ninguna función lanza por un servicio caído.
import type { Datos } from './comparar'
import { entornoBasico } from './entorno'
import type { Candidato } from './lugares'
import { resumenPlantilla } from './resumen'
import type { Entorno, Escenario, Punto } from './tipos'

// Los datos estáticos sí lanzan: sin ellos no hay app y la vista debe avisarlo.
export async function cargarDatos(fetcher: typeof fetch = fetch): Promise<Datos> {
  const [proyectos, precios, salud, colegios] = await Promise.all(['proyectos', 'precios', 'salud', 'colegios'].map(async n => {
    const r = await fetcher(`/data/${n}.json`)
    if (!r.ok) throw new Error(`no se pudo cargar ${n}`)
    return r.json()
  }))
  return { proyectos, precios, salud, colegios }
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
  const vivo = await pedir<Pick<Entorno, 'paradero' | 'metro' | 'riesgo'>>(`/api/entorno?lat=${p.lat}&lon=${p.lon}`, fetcher)
  return { ...entornoBasico(p, datos), paradero: vivo?.paradero ?? null, metro: vivo?.metro ?? null, riesgo: vivo?.riesgo ?? null }
}

export async function buscarLugaresApi(q: string, fetcher: typeof fetch = fetch): Promise<Candidato[]> {
  return (await pedir<{ candidatos: Candidato[] }>(`/api/lugares?q=${encodeURIComponent(q)}`, fetcher))?.candidatos ?? []
}

export async function pedirResumen(hoy: Escenario, otro: Escenario, fetcher: typeof fetch = fetch): Promise<{ texto: string; origen: 'modelo' | 'plantilla' }> {
  const r = await pedir<{ texto: string; origen: 'modelo' | 'plantilla' }>('/api/resumen', fetcher,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hoy, otro }) })
  return r ?? { texto: resumenPlantilla(hoy, otro), origen: 'plantilla' }
}

export async function urlVoz(fetcher: typeof fetch = fetch): Promise<string | null> {
  return (await pedir<{ url: string }>('/api/voz/sesion', fetcher))?.url ?? null
}
