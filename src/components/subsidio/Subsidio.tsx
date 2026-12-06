import { evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import Postulacion from '../formulario/Postulacion'
import Requisitos from '../siguiente/Requisitos'

type Props = { modo: 'formulario' | 'voz' | 'chat'; ficha: Ficha; fichaVista: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void; onFicha: () => void }

// Primer paso: pocos datos y, al lado, qué pide el programa según lo declarado.
export default function Subsidio({ modo, ficha, fichaVista, onCambio, consentido, onConsentir, onFicha }: Props) {
  return (
    <>
      <div><h1>Tu subsidio</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      {modo !== 'formulario' && (
        <p className="tarjeta aviso" role="note">Elegiste {modo === 'voz' ? 'hablar' : 'chatear'}. Estos datos se completan aquí, en el formulario: no los digas por {modo === 'voz' ? 'voz' : 'el chat'}. Después seguimos {modo === 'voz' ? 'hablando' : 'chateando'} en «Tu vida hoy».</p>
      )}
      <div className="columnas">
        <div className="ancha">
          <Postulacion ficha={ficha} onCambio={onCambio} consentido={consentido} onConsentir={onConsentir} />
          {consentido && <Requisitos lista={evaluarRequisitos(fichaVista)} />}
        </div>
        <div className="angosta">
          <section className="tarjeta">
            <h2>Qué sigue</h2>
            <p className="nota">Con estos datos armamos tu ficha para el Serviu.</p>
            <button type="button" className="principal ancho" onClick={onFicha}>Ver mi ficha →</button>
          </section>
        </div>
      </div>
    </>
  )
}
