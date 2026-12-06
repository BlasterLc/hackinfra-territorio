import { tipoRecorrido } from '../../../lib/formato'

// Cada recorrido en su chip: el metro con borde y esquinas rectas, los buses redondeados y neutros.
export default function Recorridos({ lista, flechas = false }: { lista: string[]; flechas?: boolean }) {
  return (
    <span className="recorridos">
      {lista.map((t, n) => (
        <span key={`${t}${n}`} style={{ display: 'contents' }}>
          {flechas && n > 0 && <span className="recorrido-sep" aria-hidden="true">→</span>}
          <span className={`recorrido ${tipoRecorrido(t)}`}>{t}</span>
        </span>
      ))}
    </span>
  )
}
