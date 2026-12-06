// Interpreta una dirección tal como se dicta: sin comas, con «número», con «calle» y a veces con una esquina.
// Devuelve las calles (una o dos) y la comuna si se nombró, sin el número de la casa: ese dato no se usa ni se guarda.

export const COMUNAS_RM_LISTA: string[] = [
  'Alhué', 'Buin', 'Calera de Tango', 'Cerrillos', 'Cerro Navia', 'Colina', 'Conchalí', 'Curacaví', 'El Bosque', 'El Monte',
  'Estación Central', 'Huechuraba', 'Independencia', 'Isla de Maipo', 'La Cisterna', 'La Florida', 'La Granja', 'La Pintana',
  'La Reina', 'Lampa', 'Las Condes', 'Lo Barnechea', 'Lo Espejo', 'Lo Prado', 'Macul', 'Maipú', 'María Pinto', 'Melipilla',
  'Ñuñoa', 'Padre Hurtado', 'Paine', 'Pedro Aguirre Cerda', 'Peñaflor', 'Peñalolén', 'Pirque', 'Providencia', 'Pudahuel',
  'Puente Alto', 'Quilicura', 'Quinta Normal', 'Recoleta', 'Renca', 'San Bernardo', 'San Joaquín', 'San José de Maipo',
  'San Miguel', 'San Pedro', 'San Ramón', 'Santiago', 'Talagante', 'Tiltil', 'Vitacura',
]

export const plano = (t: string): string => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Palabras que solas no son una calle: «Avenida Maipú» es una calle, no la comuna de Maipú.
const TIPOS = new Set(['calle', 'avenida', 'av', 'pasaje', 'camino', 'ruta', 'metro', 'estacion', 'paradero', 'plaza', 'parque', 'hospital', 'consultorio', 'cesfam', 'colegio', 'escuela', 'liceo'])
const esTipo = (t: string) => TIPOS.has(plano(t).replace(/\.$/, ''))
// Estas palabras anteceden un número que es parte del nombre: «Pasaje 5», «Calle 21 de Mayo».
const ANTES_DE_NOMBRE = new Set(['pasaje', 'calle', 'camino', 'ruta', 'linea', 'avenida'])

function sacarComuna(tokens: string[]): { resto: string[]; comuna: string | null } {
  for (let k = Math.min(4, tokens.length - 1); k >= 1; k--) {
    const cola = plano(tokens.slice(-k).join(' '))
    const comuna = COMUNAS_RM_LISTA.find(c => plano(c) === cola)
    const resto = tokens.slice(0, -k)
    if (comuna && resto.some(t => !esTipo(t))) return { resto, comuna }
  }
  return { resto: tokens, comuna: null }
}

const MARCA_NUMERO = /^(n[°º]\.?|nro\.?|num\.?|numero|#)$/
const NUMERO_PEGADO = /^(#|n[°º]\.?)\d+[a-z]?$/
const NUMERO = /^\d{1,5}[a-z]?$/

function limpiarCalle(tokens: string[]): string {
  const salida: string[] = []
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i], p = plano(t), sig = tokens[i + 1], antes = salida[salida.length - 1]
    if (NUMERO_PEGADO.test(p)) continue
    if (MARCA_NUMERO.test(p) && sig && NUMERO.test(plano(sig))) { i++; continue }
    if (p === 'calle' && i === 0 && sig && !/^\d/.test(sig)) continue
    if (NUMERO.test(p) && !(sig && plano(sig) === 'de') && !(antes && ANTES_DE_NOMBRE.has(plano(antes).replace(/\.$/, '')))) continue
    salida.push(t)
  }
  return salida.join(' ')
}

const ESQUINA = /\s+(?:esquina(?:\s+con)?|esq\.?(?:\s+con)?|cruce\s+con|con|y)\s+/i

export function interpretarDireccion(q: string): { calles: string[]; comuna: string | null } {
  const tokens = q.replace(/,/g, ' ').split(/\s+/).filter(Boolean)
  const { resto, comuna } = sacarComuna(tokens)
  const calles = resto.join(' ').split(ESQUINA).map(s => limpiarCalle(s.split(/\s+/).filter(Boolean))).filter(Boolean).slice(0, 2)
  return { calles, comuna }
}
