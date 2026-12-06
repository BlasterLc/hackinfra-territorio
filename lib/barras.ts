export type Barra = { etiqueta: 'Hoy' | 'Allá'; valor: string; pct: number | null; tono: 'neutro' | 'gana' | 'pierde' }

// Dos barras de horas al mes viajando. «Hoy» siempre neutro: el color de «Allá» lo pone el resultado, no la etiqueta.
export function barrasResultado(hoy: number | null, alla: number | null): [Barra, Barra] {
  const max = Math.max(hoy ?? 0, alla ?? 0)
  const valor = (h: number | null) => (h === null ? 'Sin dato' : `${Math.round(h)} h al mes`)
  const pct = (h: number | null) => (h === null || max === 0 ? null : (h / max) * 100)
  const dif = hoy === null || alla === null ? 0 : Math.round(alla) - Math.round(hoy)
  return [
    { etiqueta: 'Hoy', valor: valor(hoy), pct: pct(hoy), tono: 'neutro' },
    { etiqueta: 'Allá', valor: valor(alla), pct: pct(alla), tono: dif < 0 ? 'gana' : dif > 0 ? 'pierde' : 'neutro' },
  ]
}
