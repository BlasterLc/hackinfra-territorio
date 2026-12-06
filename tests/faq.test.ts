import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { PREGUNTAS } from '../src/components/inicio/preguntas'

const leer = (p: string) => readFileSync(p, 'utf8')
const todo = PREGUNTAS.map(([q, r]) => `${q} ${r}`).join(' ')

test('el FAQ de la portada tiene 5 preguntas con respuestas de una o dos frases', () => {
  expect(PREGUNTAS).toHaveLength(5)
  for (const [q, r] of PREGUNTAS) {
    expect(q).toMatch(/^¿.+\?$/)
    expect(r.length, q).toBeLessThanOrEqual(240)
  }
})

test('responde lo que ya dice la app: no califica, no pide RUT, dónde quedan los datos, fuentes y alcance', () => {
  for (const t of ['calific', 'RUT', 'ClaveÚnica', 'navegador', 'ElevenLabs', '30 días', 'Minvu', 'Minsal', 'Mineduc', 'Red Movilidad', 'Serviu', 'comités'])
    expect(todo, t).toContain(t)
})

test('no nombra programas ni promete que todo queda en el navegador', () => {
  expect(todo).not.toMatch(/DS ?\d+/)
  expect(todo).not.toMatch(/nada sale|sin salir de|nunca sale/i)
})

test('la portada muestra el FAQ plegado al pie, accesible, sin repetir ese texto en la nota', () => {
  const i = leer('src/components/inicio/Inicio.tsx')
  expect(i).toContain('<Preguntas />')
  expect(i).not.toContain('No dice si calificas')
  const p = leer('src/components/inicio/Preguntas.tsx')
  for (const t of ['<details', '<summary>', 'Preguntas frecuentes', 'aria-labelledby']) expect(p).toContain(t)
  expect(leer('src/estilos.css')).toMatch(/\.faq summary \{[^}]*min-height: 44px/)
})

test('«Tus datos» sigue diciendo que el prototipo no dice si calificas ni si hay cupo', () => {
  expect(leer('src/components/datos/TusDatos.tsx')).toContain('No dice si calificas ni si hay cupo')
})
