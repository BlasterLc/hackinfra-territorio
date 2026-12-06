import { evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import Postulacion from '../formulario/Postulacion'
import Requisitos from '../siguiente/Requisitos'

type Props = { modo: 'formulario' | 'voz' | 'chat'; ficha: Ficha; fichaVista: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void; onFicha: () => void }

// Primer paso: pocos datos y, al lado, qué pide el programa según lo declarado.
const ancho = typeof matchMedia === 'function' && matchMedia('(min-width: 41rem)').matches

export default function Subsidio({ modo, ficha, fichaVista, onCambio, consentido, onConsentir, onFicha }: Props) {
  return (
    <>
      <div><h1>Tu subsidio</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      {modo !== 'formulario' && (
        <p className="nota">Elegiste {modo === 'voz' ? 'hablar' : 'chatear'} para contar tu día a día (lugares y horarios), en «Tu vida hoy». El subsidio, en cambio, se completa aquí, en un formulario.</p>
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
