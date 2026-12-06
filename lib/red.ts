// Viaje en transporte público sobre la programación de DTPM (scripts/datos/red.py).
// Se busca hacia atrás desde el destino: una sola búsqueda sirve para comparar los 82 orígenes.
import { CONFIG } from './config'
import { distanciaMetros } from './geo'
import type { Punto } from './tipos'

// s: paraderos [lat, lon]. p: [recorrido, esMetro, frecuencia en s, paraderos, segundos desde el inicio].
export type RedCruda = { s: number[][]; p: [string, number, number, number[], number[]][] }
export type Viaje = { minutos: number; tramos: string[] }

const ACCESO_PARADERO_M = 1000, TRANSBORDO_M = 300, SOLO_A_PIE_M = 2500, ACCESO_METRO_S = 180, ESPERA_MAXIMA_S = 900
const CELDA = 0.004 // ≈ 370 m en el lado corto

const aPie = (metros: number) => (metros * CONFIG.FACTOR_CALLE) / (CONFIG.VELOCIDAD_KMH.pie / 3.6)
const punto = (s: number[]): Punto => ({ lat: s[0], lon: s[1] })

type Busqueda = { costo: Float64Array; sigue: Int32Array }
export type Red = {
  cruda: RedCruda
  cerca: (p: Punto, radio: number) => [number, number][]
  grafo: { desde: Int32Array; hacia: Int32Array; peso: Float64Array }
  patronDe: Int32Array
  busquedas: Map<string, Busqueda>
}

export function prepararRed(cruda: RedCruda): Red {
  const rejilla = new Map<string, number[]>()
  cruda.s.forEach((s, i) => {
    const k = `${Math.floor(s[0] / CELDA)},${Math.floor(s[1] / CELDA)}`
    const celda = rejilla.get(k)
    if (celda) celda.push(i); else rejilla.set(k, [i])
  })
  const cerca = (p: Punto, radio: number) => {
    const i = Math.floor(p.lat / CELDA), j = Math.floor(p.lon / CELDA), n = Math.ceil(radio / 370) + 1
    const r: [number, number][] = []
    for (let a = i - n; a <= i + n; a++) for (let b = j - n; b <= j + n; b++) {
      for (const s of rejilla.get(`${a},${b}`) ?? []) {
        const d = distanciaMetros(p, punto(cruda.s[s]))
        if (d <= radio) r.push([s, d])
      }
    }
    return r
  }

  // Nodos: primero los paraderos y después «arriba del vehículo» en cada parada de cada servicio.
  const paraderos = cruda.s.length
  const total = paraderos + cruda.p.reduce((n, p) => n + p[3].length, 0)
  const patronDe = new Int32Array(total).fill(-1)
  const entrantes: [number, number, number][] = [] // [llega a, sale de, segundos]
  let nodo = paraderos
  cruda.p.forEach(([, metro, frecuencia, ss, t], n) => {
    const espera = Math.min(frecuencia / 2, ESPERA_MAXIMA_S) + (metro ? ACCESO_METRO_S : 0)
    ss.forEach((s, i) => {
      patronDe[nodo + i] = n
      if (i + 1 < ss.length) {
        entrantes.push([nodo + i, s, espera], [nodo + i + 1, nodo + i, t[i + 1] - t[i]], [ss[i + 1], nodo + i, t[i + 1] - t[i]])
      }
    })
    nodo += ss.length
  })
  cruda.s.forEach((s, i) => { for (const [o, d] of cerca(punto(s), TRANSBORDO_M)) if (o !== i) entrantes.push([i, o, aPie(d)]) })

  const desde = new Int32Array(total + 1), hacia = new Int32Array(entrantes.length), peso = new Float64Array(entrantes.length)
  for (const [a] of entrantes) desde[a + 1]++
  for (let i = 0; i < total; i++) desde[i + 1] += desde[i]
  const lleno = desde.slice()
  for (const [a, b, w] of entrantes) { const k = lleno[a]++; hacia[k] = b; peso[k] = w }
  return { cruda, cerca, grafo: { desde, hacia, peso }, patronDe, busquedas: new Map() }
}

function buscarHacia(red: Red, destino: Punto): Busqueda {
  const clave = `${destino.lat},${destino.lon}`
  const guardada = red.busquedas.get(clave)
  if (guardada) return guardada
  const { desde, hacia, peso } = red.grafo
  const total = red.patronDe.length
  const costo = new Float64Array(total).fill(Infinity), sigue = new Int32Array(total).fill(-1)
  const monton: [number, number][] = []
  const meter = (c: number, x: number) => {
    let i = monton.push([c, x]) - 1
    while (i > 0) { const p = (i - 1) >> 1; if (monton[p][0] <= c) break; monton[i] = monton[p]; i = p }
    monton[i] = [c, x]
  }
  const sacar = () => {
    const raiz = monton[0], ultimo = monton.pop()!
    if (monton.length) {
      let i = 0
      for (;;) {
        let h = 2 * i + 1
        if (h >= monton.length) break
        if (h + 1 < monton.length && monton[h + 1][0] < monton[h][0]) h++
        if (monton[h][0] >= ultimo[0]) break
        monton[i] = monton[h]; i = h
      }
      monton[i] = ultimo
    }
    return raiz
  }
  for (const [s, d] of red.cerca(destino, ACCESO_PARADERO_M)) { costo[s] = aPie(d); meter(costo[s], s) }
  while (monton.length) {
    const [c, x] = sacar()
    if (c > costo[x]) continue
    for (let k = desde[x]; k < desde[x + 1]; k++) {
      const y = hacia[k], n = c + peso[k]
      if (n < costo[y]) { costo[y] = n; sigue[y] = x; meter(n, y) }
    }
  }
  const lista = { costo, sigue }
  red.busquedas.set(clave, lista)
  return lista
}

// null = no hay recorrido programado ni se puede caminar.
export function viajeRed(red: Red, origen: Punto, destino: Punto): Viaje | null {
  const { costo, sigue } = buscarHacia(red, destino)
  const directo = distanciaMetros(origen, destino)
  let mejor = directo <= SOLO_A_PIE_M ? aPie(directo) : Infinity, inicio = -1
  for (const [s, d] of red.cerca(origen, ACCESO_PARADERO_M)) {
    if (aPie(d) + costo[s] < mejor) { mejor = aPie(d) + costo[s]; inicio = s }
  }
  if (mejor === Infinity) return null
  const tramos: string[] = []
  for (let x = inicio; x >= 0; x = sigue[x]) {
    const n = red.patronDe[x]
    if (n >= 0 && tramos[tramos.length - 1] !== red.cruda.p[n][0]) tramos.push(red.cruda.p[n][0])
  }
  return { minutos: Math.round(mejor / 60), tramos }
}
