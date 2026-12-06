import type { Paso } from '../../../lib/estado'

const PASOS: [Paso, string][] = [['ficha', 'Mi familia'], ['proyectos', 'Proyectos'], ['comparar', 'Comparar'], ['siguiente', 'Qué hago ahora'], ['perfil', 'Mi ficha']]

export function Logo() {
  return (
    <span className="logo">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <path d="M5 24 C5 12 25 20 25 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="5" cy="24" r="4" fill="currentColor" /><circle cx="25" cy="8" r="5" fill="#c2255c" />
      </svg>
      ¿Dónde puedo vivir?
    </span>
  )
}

export default function Cabecera({ paso, onPaso }: { paso: Paso; onPaso: (p: Paso) => void }) {
  return (
    <header className="cabecera">
      <div>
        <button type="button" onClick={() => onPaso('modo')} aria-label="Inicio" style={{ border: 0, padding: 0 }}><Logo /></button>
        <nav className="pasos" aria-label="Pasos">
          {PASOS.map(([id, nombre]) => (
            <button key={id} type="button" aria-current={paso === id ? 'step' : undefined} onClick={() => onPaso(id)}>{nombre}</button>
          ))}
        </nav>
      </div>
    </header>
  )
}
