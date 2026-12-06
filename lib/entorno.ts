import { distanciaMetros } from './geo'
import type { Colegio, Entorno, Establecimiento, Punto } from './tipos'

const conDistancia = <T extends { punto: Punto }>(p: Punto, lista: T[]) =>
  lista.map(x => ({ ...x, metros: Math.round(distanciaMetros(p, x.punto)) })).sort((a, b) => a.metros - b.metros)

// Distancias en línea recta.
export function entornoBasico(p: Punto, datos: { salud: Establecimiento[]; colegios: Colegio[] }): Pick<Entorno, 'salud' | 'colegios1km' | 'colegioCercano'> {
  const s = conDistancia(p, datos.salud)[0]
  // Solo enseñanza regular de niños y jóvenes.
  const colegios = conDistancia(p, datos.colegios.filter(c => c.regular !== false))
  const cerca = colegios.filter(c => c.metros <= 1000)
  const elegido = colegios.find(c => c.gratuito) ?? colegios[0]
  return {
    salud: s ? { nombre: s.nombre, tipo: s.tipo, publico: s.publico, metros: s.metros } : null,
    colegios1km: colegios.length ? { total: cerca.length, gratuitos: cerca.filter(c => c.gratuito).length } : null,
    colegioCercano: elegido ? { nombre: elegido.nombre, pago: elegido.pago, punto: elegido.punto, metros: elegido.metros } : null,
  }
}
