import { useState } from 'react'
import { MAXIMO_PROYECTOS, filtrarPorComuna } from '../../../lib/estado'
import type { Proyecto } from '../../../lib/tipos'

type Props = { proyectos: Proyecto[]; seleccion: string[]; onElegir: (id: string) => void }

export default function ListaProyectos({ proyectos, seleccion, onElegir }: Props) {
  const [comuna, setComuna] = useState('')
  const comunas = [...new Set(proyectos.map(p => p.comuna))].sort((a, b) => a.localeCompare(b, 'es'))
  const lleno = seleccion.length >= MAXIMO_PROYECTOS

  return (
    <section>
      <label>
        Comuna{' '}
        <select value={comuna} onChange={e => setComuna(e.target.value)}>
          <option value="">Todas</option>
          {comunas.map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      <p role="status">{seleccion.length} de {MAXIMO_PROYECTOS} elegidos.</p>
      <ul className="lista">
        {filtrarPorComuna(proyectos, comuna).map(p => {
          const elegido = seleccion.includes(p.id)
          return (
            <li key={p.id}>
              <label className={elegido ? 'proyecto elegido' : 'proyecto'}>
                <input type="checkbox" checked={elegido} disabled={!elegido && lleno} onChange={() => onElegir(p.id)} />
                <span>
                  <strong>{p.nombre}</strong>
                  <small>{p.comuna} · {p.tipoVivienda} · {p.viviendas} viviendas · {p.estadoObra} ({p.anio})</small>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <small>Fuente: Minvu. Confirma disponibilidad con la inmobiliaria o el Serviu.</small>
    </section>
  )
}
