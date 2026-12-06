import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { FAMILIA_EJEMPLO, FICHA_VACIA } from '../lib/ejemplo'
import { estadoGuardado } from '../lib/perfil'

describe('qué hay guardado en este navegador', () => {
  test('nada: vacío', () => { expect(estadoGuardado(FICHA_VACIA)).toBe('vacio') })
  test('la familia de ejemplo intacta: ejemplo', () => { expect(estadoGuardado(FAMILIA_EJEMPLO)).toBe('ejemplo') })
  test('el ejemplo con un dato cambiado ya es propio: no se borra a escondidas', () => {
    expect(estadoGuardado({ ...FAMILIA_EJEMPLO, gastos: { ...FAMILIA_EJEMPLO.gastos, otros: 12345 } })).toBe('propio')
  })
  test('una ficha propia: propio', () => {
    expect(estadoGuardado({ ...FICHA_VACIA, hogar: { lat: -33.5, lon: -70.6 }, hogarNombre: 'La Florida' })).toBe('propio')
  })
})

describe('«Empezar» no hereda el ejemplo', () => {
  const app = readFileSync('src/App.tsx', 'utf8')
  const inicio = readFileSync('src/components/inicio/Inicio.tsx', 'utf8')
  test('al empezar con el ejemplo guardado, se parte de cero', () => {
    expect(app).toMatch(/const empezar = \(\) => \{[\s\S]*?estadoGuardado\(ficha\) === 'ejemplo'[\s\S]*?setFicha\(FICHA_VACIA\)[\s\S]*?setSeleccion\(\[\]\)[\s\S]*?setPaso\('subsidio'\)/)
    expect(app).toContain('onEmpezar={empezar}')
  })
  test('con una ficha propia, la portada ofrece continuar o empezar de cero', () => {
    expect(inicio).toContain('Tienes una ficha guardada en este navegador')
    expect(inicio).toContain('Seguir con mi ficha')
    expect(inicio).toContain('Empezar de cero')
    expect(app).toContain("propia={estadoGuardado(ficha) === 'propio'}")
  })
})
