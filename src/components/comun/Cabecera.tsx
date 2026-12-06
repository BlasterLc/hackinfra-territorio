import { useRef, useState } from 'react'
import { PASOS_FLUJO, type Paso } from '../../../lib/estado'


export function Logo({ claro = false }: { claro?: boolean }) {
  // Sobre fondo oscuro (el pie) el arco es blanco y el cruce oscuro; los ids son propios para no chocar con los de la cabecera.
  const sol = claro ? 'marca-sol-claro' : 'marca-sol'
  const puerta = claro ? 'marca-puerta-claro' : 'marca-puerta'
  return (
    <span className="logo">
      {/* Marca «Umbral». Fondo claro: arco #0A0A0B y cruce blanco, como el de la cabecera. */}
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id={sol} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FF5A2E" /><stop offset="1" stopColor="#FFB21C" /></linearGradient>
          <clipPath id={puerta}><path d="M8 58V30a16 16 0 0 1 32 0V58Z" /></clipPath>
        </defs>
        <path fill={claro ? '#FFFFFF' : '#0A0A0B'} d="M8 58V30a16 16 0 0 1 32 0V58Z" />
        <circle cx="43" cy="24" r="14" fill={`url(#${sol})`} />
        <circle cx="43" cy="24" r="14" fill={claro ? '#0A0A0B' : '#FFFFFF'} clipPath={`url(#${puerta})`} />
      </svg>
      <span>Llave en mano</span>
    </span>
  )
}

export default function Cabecera({ paso, onPaso }: { paso: Paso; onPaso: (p: Paso) => void }) {
  const [abierto, setAbierto] = useState(false)
  const n = PASOS_FLUJO.findIndex(([id]) => id === paso)
  const ir = (p: Paso) => { setAbierto(false); onPaso(p) }
  const boton = useRef<HTMLButtonElement>(null)
  const cerrarConEscape = (e: React.KeyboardEvent) => { if (e.key === 'Escape' && abierto) { setAbierto(false); boton.current?.focus() } }
  return (
    <header className="cabecera">
      <div>
        <button type="button" onClick={() => ir('modo')} aria-label="Inicio" style={{ border: 0, padding: 0 }}><Logo /></button>
        {paso !== 'modo' && (
          <>
            {/* Escritorio: todos los pasos. Teléfono: solo el actual, con un menú. */}
            <nav className="pasos" aria-label="Pasos">
              {PASOS_FLUJO.map(([id, nombre]) => (
                <button key={id} type="button" aria-current={paso === id ? 'step' : undefined} onClick={() => ir(id)}>{nombre}</button>
              ))}
            </nav>
            <div className="menu-paso" onKeyDown={cerrarConEscape}>
              <button ref={boton} type="button" aria-expanded={abierto} aria-controls="menu-pasos" onClick={() => setAbierto(a => !a)}>
                {n < 0 ? 'Ir a un paso' : `Paso ${n + 1} de ${PASOS_FLUJO.length} · ${PASOS_FLUJO[n][1]}`} <span aria-hidden="true">{abierto ? '▴' : '▾'}</span>
              </button>
              {abierto && (
                <ul id="menu-pasos">{PASOS_FLUJO.map(([id, nombre]) => (
                  <li key={id}><button type="button" aria-current={paso === id ? 'step' : undefined} onClick={() => ir(id)}>{nombre}</button></li>
                ))}</ul>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  )
}
