import type { Paso } from '../../../lib/estado'

const PASOS: [Paso, string][] = [['ficha', 'Mi familia'], ['proyectos', 'Proyectos'], ['comparar', 'Comparar'], ['siguiente', 'Qué hago ahora'], ['perfil', 'Mi ficha']]

export function Logo() {
  return (
    <span className="logo">
      {/* Marca «Umbral». Fondo claro: arco #0A0A0B y cruce blanco, como el de la cabecera. */}
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="marca-sol" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FF5A2E" /><stop offset="1" stopColor="#FFB21C" /></linearGradient>
          <clipPath id="marca-puerta"><path d="M8 58V30a16 16 0 0 1 32 0V58Z" /></clipPath>
        </defs>
        <path fill="#0A0A0B" d="M8 58V30a16 16 0 0 1 32 0V58Z" />
        <circle cx="43" cy="24" r="14" fill="url(#marca-sol)" />
        <circle cx="43" cy="24" r="14" fill="#FFFFFF" clipPath="url(#marca-puerta)" />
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
