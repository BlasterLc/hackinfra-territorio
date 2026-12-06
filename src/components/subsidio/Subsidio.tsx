import { evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Postulacion from '../formulario/Postulacion'
import Requisitos from '../siguiente/Requisitos'

type Props = { dictado: boolean; onDictado: (si: boolean) => void; modo: 'formulario' | 'voz' | 'chat'; ficha: Ficha; fichaVista: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void; onFicha: () => void; onFormulario: () => void }

// Primer paso: pocos datos y, al lado, qué pide el programa según lo declarado.
const ancho = typeof matchMedia === 'function' && matchMedia('(min-width: 41rem)').matches

export default function Subsidio({ dictado, onDictado, modo, ficha, fichaVista, onCambio, consentido, onConsentir, onFicha, onFormulario }: Props) {
  return (
    <>
      <div><h1>Tu subsidio</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      {modo !== 'formulario' && (
        <section className="tarjeta aviso" aria-label="Dictar datos de postulación">
          <p>Elegiste {modo === 'voz' ? 'hablar' : 'chatear'} para contar tu día a día (lugares y horarios), en «Tu vida hoy». {dictado
            ? 'Si quieres, también puedes saltarte este formulario y contarle estos datos al asistente allá. Los revisas al final, en tu ficha.'
            : 'El subsidio, en cambio, se completa aquí, en un formulario.'}</p>
          <button type="button" onClick={onFormulario}>Mejor uso el formulario</button>
          {consentido ? (
            <>
              <ul>{CONSENTIMIENTOS.dictado.resumen.map(l => <li key={l}>{l}</li>)}</ul>
              <label className="casilla"><input type="checkbox" checked={dictado} onChange={e => onDictado(e.target.checked)} /> {CONSENTIMIENTOS.dictado.casilla}</label>
            </>
          ) : <p className="nota">Cuando aceptes usar tus datos aquí, podrás elegir también dictarlos.</p>}
        </section>
      )}
      <div className="columnas">
        <div className="ancha">
          <Postulacion ficha={ficha} onCambio={onCambio} consentido={consentido} onConsentir={onConsentir} />
          {consentido && (
            <>
              <button type="button" className="principal ancho" onClick={onFicha}>Seguir con tu vida hoy →</button>
              <details className="tarjeta" open={ancho}>
                <summary>Qué pide el programa, según lo que declaraste</summary>
                <Requisitos lista={evaluarRequisitos(fichaVista)} />
              </details>
            </>
          )}
        </div>
      </div>
    </>
  )
}
