import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const leer = (p: string) => readFileSync(p, 'utf8')

test('«Empezar» lleva directo a «Tu subsidio»: la portada ya no pide elegir formulario, voz o chat', () => {
  const i = leer('src/components/inicio/Inicio.tsx')
  expect(i).not.toContain('radiogroup')
  expect(i).not.toContain('¿Cómo quieres contarnos')
  expect(i).not.toContain('Continuar')
  expect(i).not.toContain('onModo')
  expect(i).toMatch(/onClick=\{onEmpezar\}[^>]*>Empezar</)
  const app = leer('src/App.tsx')
  expect(app).toContain('onEmpezar={empezar}')
  expect(app).toMatch(/const empezar = \(\) => \{[\s\S]*?setPaso\('subsidio'\)\n  \}/)
  expect(app).not.toContain('onModo')
})

test('la elección de formulario, voz o chat vive solo en «Tu vida hoy», donde se usa', () => {
  const app = leer('src/App.tsx')
  expect(app).toContain('aria-label="Cómo quieres contarlo"')
  expect(app).toContain("const [modo, setModo] = useState<Modo>('formulario')")
})

test('«Tu subsidio» ya no recuerda una elección que no se hizo', () => {
  const s = leer('src/components/subsidio/Subsidio.tsx')
  expect(s).not.toContain('Elegiste')
  expect(s).not.toContain('modo')
})

test('los estilos de la pantalla de elección se fueron con ella', () => {
  const css = leer('src/estilos.css')
  expect(css).not.toMatch(/\.modo\b/)
  expect(css).not.toMatch(/\.eleccion\b/)
})
