import type { Ficha } from '../../../lib/tipos'
import Postulacion from '../formulario/Postulacion'
import Programas from './Programas'

type Props = { ficha: Ficha; fichaVista: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void; onFicha: () => void }

// Primer paso: pocos datos y, debajo, a qué programa podría postular según lo declarado.
export default function Subsidio({ ficha, fichaVista, onCambio, consentido, onConsentir, onFicha }: Props) {
  return (
    <>
      <div><h1>Tu subsidio</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      <div className="columnas">
        <div className="ancha">
          <Postulacion ficha={ficha} onCambio={onCambio} consentido={consentido} onConsentir={onConsentir} />
          {consentido && (
            <>
              <Programas ficha={fichaVista} />
              <div className="barra-cta">
                <button type="button" className="principal ancho" onClick={onFicha}>Seguir con tu vida hoy →</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
