import type { Requisito } from '../../../lib/tipos'

const ESTADO: Record<Requisito['estado'], string> = { cumple: 'Cumple según lo declarado', no_cumple: 'No cumple', falta_dato: 'Falta dato', revisar: 'Por revisar' }

export default function Requisitos({ lista }: { lista: Requisito[] }) {
  return (
    <section className="tarjeta">
      <h2>Requisitos DS19, uno por uno</h2>
      <div>
        {lista.map(r => (
          <div key={r.id} className="requisito">
            <div>{r.texto}<br /><a href={r.fuenteUrl} target="_blank" rel="noreferrer" className="nota">Ver fuente</a></div>
            <span className={`chip ${r.estado}`}>{ESTADO[r.estado]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
