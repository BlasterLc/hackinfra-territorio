const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

// DS49 son proyectos de comités ya conformados: no son oferta abierta, y no se mezclan con los DS19 sin decirlo.
export const etiquetaPrograma = (p: { programa?: string }): string | null => (p.programa === 'DS49' ? 'DS49 · comité ya conformado' : null)

export const pesos = (n: number | null): string => (n === null ? 'sin dato' : `$${miles(n)}`)

export function metros(n: number | null): string {
  if (n === null) return 'sin dato'
  return n < 1000 ? `${Math.round(n)} m` : `${(n / 1000).toFixed(1).replace('.', ',')} km`
}

export function fraseAnual(d: { horas: number; jornadas: number } | null): string {
  if (!d) return 'sin dato'
  if (d.horas === 0) return 'las mismas horas al año viajando'
  return `${Math.abs(d.horas)} horas ${d.horas > 0 ? 'más' : 'menos'} al año viajando: ${Math.abs(d.jornadas)} jornadas de 8 horas`
}

export function titularAnual(d: { horas: number; jornadas: number } | null): { destacado: string; resto: string; detalle: string } {
  if (!d) return { destacado: 'Sin dato', resto: 'de horas al año viajando', detalle: 'Falta información para estimarlo.' }
  if (d.horas === 0) return { destacado: 'Las mismas horas', resto: 'al año viajando', detalle: 'Estimado.' }
  return { destacado: `${Math.abs(d.horas)} horas ${d.horas > 0 ? 'más' : 'menos'}`, resto: 'al año viajando',
    detalle: `Equivale a ${Math.abs(d.jornadas)} días de trabajo de 8 horas. Estimado.` }
}

export const notaTiempos = (conRed: boolean): string => (conRed
  ? 'Tiempos en transporte público calculados con recorridos y frecuencias programadas de Red y Metro (DTPM) para un día laboral cerca de las 07:30; la vuelta se supone igual a la ida. Son estimados y no consideran tráfico ni atrasos. Auto y distancias: línea recta.'
  : 'Tiempos, distancias y costos son estimados en línea recta con velocidad media; no consideran rutas, Metro ni tráfico.')

// Las líneas de Metro se escriben L1…L7 (y L4A); lo demás son buses. No fijamos colores de línea: no los confirmamos en una fuente oficial.
export const tipoRecorrido = (t: string): 'metro' | 'bus' => (/^L\d+[A-Z]?$/.test(t.trim()) ? 'metro' : 'bus')

// Letra chica del mapa de Comparar; vive en «Cómo se calcula» para no competir con el resultado.
export const notaForma = 'Mapa: los edificios vienen de OpenStreetMap. Confirma disponibilidad con la inmobiliaria o el Serviu.'
export const notaServicios = 'Salud y colegios: la distancia es en línea recta, no el camino a pie. Fuente: Minsal y Mineduc.'

// Va junto al interruptor de cambio de colegio de Comparar cuando quien estudia podría cambiarse de colegio.
export const notaSupuesto = 'Para el cambio usamos el colegio más cercano que tenemos en datos; no sabemos si hay matrícula.'

// Los requisitos de la app son de DS19: no valen para un proyecto de comité DS49.
export const AVISO_DS49 = 'Este proyecto es de un comité DS49 ya conformado: no es oferta abierta. Los requisitos de «Tu subsidio» son de DS19 y no valen para postular a un proyecto DS49: consulta al Serviu cómo se entra.'

// Comunas de la Región Metropolitana (para decir en cuántas hay proyectos).
export const COMUNAS_RM = 52
