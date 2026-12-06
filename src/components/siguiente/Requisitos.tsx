import { useEffect, useRef } from 'react'
import { resumenRequisitos } from '../../../lib/perfil'
import type { Requisito } from '../../../lib/tipos'

const ESTADO: Record<Requisito['estado'], string> = { cumple: 'Cumple según lo declarado', no_cumple: 'No cumple', falta_dato: 'Falta dato', revisar: 'Por revisar' }

const Lista = ({ lista }: { lista: Requisito[] }) => (
  <div>
    {lista.map(r => (
      <div key={r.id} className="requisito">
        <div>
          <b>{r.corto}</b>
          <details className="mas"><summary>Más detalle</summary><p className="nota">{r.texto}</p></details>
          <a href={r.fuenteUrl} target="_blank" rel="noreferrer" className="nota" aria-label={`Ver fuente de: ${r.corto}`}>Ver fuente</a>
        </div>
        <span className={`chip ${r.estado}`}>{ESTADO[r.estado]}</span>
      </div>
    ))}
  </div>
)

// Con `plegable` la lista queda bajo un resumen de una línea. Al imprimir se abre: la hoja lleva todo.
export default function Requisitos({ lista, plegable = false }: { lista: Requisito[]; plegable?: boolean }) {
  const detalle = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const abrir = () => { if (detalle.current) detalle.current.open = true }
    window.addEventListener('beforeprint', abrir)
    return () => window.removeEventListener('beforeprint', abrir)
  }, [])
  return (
    <section className="tarjeta documento">
      <h2>Requisitos DS19, uno por uno</h2>
      {plegable ? (
        <>
          <p>{resumenRequisitos(lista)}</p>
          <details ref={detalle}><summary>Ver los {lista.length} requisitos con su fuente</summary><Lista lista={lista} /></details>
        </>
      ) : <Lista lista={lista} />}
    </section>
  )
}
