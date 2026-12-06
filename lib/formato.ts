const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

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
    detalle: `Son ${Math.abs(d.jornadas)} jornadas de 8 horas. Estimado.` }
}

export const notaTiempos = (conRed: boolean): string => (conRed
  ? 'Tiempos en transporte público calculados con recorridos y frecuencias programadas de Red y Metro (DTPM) para un día laboral cerca de las 07:30; la vuelta se supone igual a la ida. Son estimados y no consideran tráfico ni atrasos. Auto y distancias: línea recta.'
  : 'Tiempos, distancias y costos son estimados en línea recta con velocidad media; no consideran rutas, Metro ni tráfico.')

// Las líneas de Metro se escriben L1…L7 (y L4A); lo demás son buses. No fijamos colores de línea: no los confirmamos en una fuente oficial.
export const tipoRecorrido = (t: string): 'metro' | 'bus' => (/^L\d+[A-Z]?$/.test(t.trim()) ? 'metro' : 'bus')

// Línea del supuesto de cambio de colegio: mismo peso que «Estimado». Positivo = ahorra horas.
export const frasesSupuesto = (etiquetas: string[], colegio: string, horasExtra: number): string =>
  `Y ${Math.abs(horasExtra)} horas ${horasExtra >= 0 ? 'menos' : 'más'} si ${etiquetas.join(' y ')} se cambia${etiquetas.length > 1 ? 'n' : ''} a ${colegio}. Es un supuesto: no sabemos si hay matrícula.`
