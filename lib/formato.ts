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
