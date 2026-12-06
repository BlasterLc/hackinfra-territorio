export type Barra = { etiqueta: 'Hoy' | 'Allá' | 'Allá con cambio'; valor: string; pct: number | null; tono: 'neutro' | 'gana' | 'pierde' }

// Barras de horas al mes viajando. «Hoy» siempre neutro: el color de «Allá» lo pone el resultado, no la etiqueta.
// La tercera, «Allá con cambio», existe solo si quien estudia podría cambiarse de colegio.
export function barrasResultado(hoy: number | null, alla: number | null, conCambio?: number | null): Barra[] {
  const max = Math.max(hoy ?? 0, alla ?? 0, conCambio ?? 0)
  const valor = (h: number | null) => (h === null ? 'Sin dato' : `${Math.round(h)} h al mes`)
  const pct = (h: number | null) => (h === null || max === 0 ? null : (h / max) * 100)
  const tono = (h: number | null): Barra['tono'] => { const d = hoy === null || h === null ? 0 : Math.round(h) - Math.round(hoy); return d < 0 ? 'gana' : d > 0 ? 'pierde' : 'neutro' }
  const barras: Barra[] = [
    { etiqueta: 'Hoy', valor: valor(hoy), pct: pct(hoy), tono: 'neutro' },
    { etiqueta: 'Allá', valor: valor(alla), pct: pct(alla), tono: tono(alla) },
  ]
  if (conCambio !== undefined) barras.push({ etiqueta: 'Allá con cambio', valor: valor(conCambio), pct: pct(conCambio), tono: tono(conCambio) })
  return barras
}
