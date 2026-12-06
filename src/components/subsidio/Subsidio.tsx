import { AVISO_PRIORIDAD, ETIQUETA_ESTADO, evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import Monto from '../Monto'

type Props = { ficha: Ficha; onCambio: (f: Ficha) => void; onSiguiente: () => void }

export default function Subsidio({ ficha, onCambio, onSiguiente }: Props) {
  const p = ficha.postulacion
  const poner = (parte: Partial<Ficha['postulacion']>) => onCambio({ ...ficha, postulacion: { ...p, ...parte } })
  const requisitos = evaluarRequisitos(ficha)

  return (
    <section>
      <h2>Tu subsidio</h2>
      <p>Cuéntanos tres datos. Te mostramos qué pide el subsidio, qué se cumple según lo que ingresaste y qué te falta por reunir.</p>
      <form onSubmit={e => { e.preventDefault(); onSiguiente() }}>
        <Monto nombre="Tramo del Registro Social de Hogares (%)" valor={p.tramoRSH} onValor={n => poner({ tramoRSH: n })} />
        <Monto nombre="Ahorro para la vivienda (UF)" valor={p.ahorroUF} onValor={n => poner({ ahorroUF: n })} />
        <label className="campo">¿Tienen un subsidio sin aplicar?
          <select value={String(p.subsidioSinAplicar)} onChange={e => poner({ subsidioSinAplicar: e.target.value === 'null' ? null : e.target.value === 'true' })}>
            <option value="null">No sé</option><option value="true">Sí</option><option value="false">No</option>
          </select>
        </label>

        <h3>Qué se pide (programa DS19)</h3>
        <ul className="requisitos">
          {requisitos.map(r => (
            <li key={r.id} className={`requisito ${r.estado}`}>
              <strong>{ETIQUETA_ESTADO[r.estado]}.</strong> {r.texto} <a href={r.fuenteUrl} target="_blank" rel="noreferrer">Fuente</a>
            </li>
          ))}
        </ul>
        {p.subsidioSinAplicar && <p role="note">{AVISO_PRIORIDAD.texto} <a href={AVISO_PRIORIDAD.fuenteUrl} target="_blank" rel="noreferrer">Fuente</a></p>}
        <p><small>Es lo que declaras, sin verificar. No es una respuesta del Serviu. Los programas DS1 y DS49 se agregan a esta lista próximamente.</small></p>
        <button type="submit">Dejar mi ficha lista</button>
      </form>
    </section>
  )
}
