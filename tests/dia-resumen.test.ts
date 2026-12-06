import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { resumirDia, type FilaDia, type Viaje } from '../lib/dia'

const v = (sale: string, llega: string, minutos: number, aPie = false): Viaje => ({ sale, entra: '08:00', termina: '15:30', llega, minutos, aPie })
const fila = (hoy: Viaje | null, alla: Viaje | null): FilaDia => ({ id: 'e1', etiqueta: 'Estudiante 1', rol: 'estudio', hoy, alla })

test('dice en palabras cuánto cambia el viaje del día, ida y vuelta', () => {
  const r = resumirDia(fila(v('07:17', '16:13', 43), v('07:53', '15:37', 7, true)))
  expect(r.diferencia).toBe(72)
  expect(r.frase).toBe('Viajarías 72 min menos al día.')
  expect(r.sale).toBe('Sales de casa a las 07:53; hoy a las 07:17.')
  expect(r.vuelve).toBe('Vuelves a las 15:37; hoy a las 16:13.')
})

test('si el viaje es más largo o igual, también lo dice', () => {
  expect(resumirDia(fila(v('07:30', '18:00', 30), v('07:00', '18:30', 60))).frase).toBe('Viajarías 60 min más al día.')
  expect(resumirDia(fila(v('07:30', '18:00', 30), v('07:30', '18:00', 30))).frase).toBe('Viajarías lo mismo.')
})

test('sin dato en alguno de los dos escenarios no inventa una diferencia', () => {
  const r = resumirDia(fila(v('07:30', '18:00', 30), null))
  expect(r.diferencia).toBeNull()
  expect(r.frase).toBe('Falta información para comparar este día.')
  expect(r.sale).toBe('')
})

test('la línea del día muestra dos cifras grandes por persona y deja las barras plegadas', () => {
  const l = readFileSync('src/components/comparar/LineaDia.tsx', 'utf8')
  expect(l).toContain('resumirDia')
  expect(l).toContain('cifras-dia')
  expect(l).toMatch(/<details[^>]*>\s*<summary>Ver el día en una barra/)
})
