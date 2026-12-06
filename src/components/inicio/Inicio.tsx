import { useState } from 'react'
import type { Datos } from '../../../lib/comparar'
import { pesos } from '../../../lib/formato'

type Modo = 'formulario' | 'voz' | 'chat'
type Props = { datos: Datos | null; onEjemplo: () => void; onModo: (m: Modo) => void }

// Portada corta: un mensaje y un llamado. Cómo contar el caso se elige al empezar.
export default function Inicio({ datos, onEjemplo, onModo }: Props) {
  const [eligiendo, setEligiendo] = useState(false)
  const [modo, setModo] = useState<Modo | null>(null)
  const viviendas = datos ? pesos(datos.proyectos.reduce((a, p) => a + p.viviendas, 0)).slice(1) : null
  if (eligiendo) {
    const OPCIONES: [Modo, string, string][] = [
      ['formulario', 'Con un formulario', 'Tu tramo, ahorro y situación del subsidio.'],
      ['voz', 'Hablando', 'Lo usarás en «Tu vida hoy», después de revisar tu subsidio. El audio pasa por ElevenLabs.'],
      ['chat', 'Chateando', 'Lo usarás en «Tu vida hoy», después de revisar tu subsidio. Lo que escribes pasa por ElevenLabs.'],
    ]
    return (
      <div className="eleccion">
        <h1 id="como-contar">¿Cómo quieres contarnos de tu familia?</h1>
        <div role="radiogroup" aria-labelledby="como-contar" className="eleccion">
          {OPCIONES.map(([id, titulo, detalle]) => (
            <button key={id} type="button" role="radio" aria-checked={modo === id} className="modo" onClick={() => setModo(id)}>
              <strong>{titulo}</strong><span>{detalle}</span>
            </button>
          ))}
        </div>
        <button type="button" className="principal ancho" disabled={!modo} onClick={() => modo && onModo(modo)}>Continuar</button>
        <button type="button" className="enlace" onClick={() => setEligiendo(false)}>← Volver</button>
      </div>
    )
  }
  return (
    <div className="portada">
      <h1>Encuentra el subsidio que se ajusta a <em>tu familia</em> y deja tu ficha lista</h1>
      <p style={{ fontSize: '1.2rem' }}>Te mostramos qué pide el programa, qué se cumple según lo que declaras y qué falta. Después puedes ver cómo cambiaría tu día en cada proyecto.</p>
      <div className="fila">
        <button type="button" className="llamado" onClick={() => setEligiendo(true)}>Empezar</button>
        <button type="button" className="enlace" onClick={onEjemplo}>Ver un ejemplo</button>
      </div>
      <p className="nota">Tu subsidio → Tu ficha → Tu vida hoy → Compara proyectos</p>
      <p className="nota">
        {datos && `${datos.proyectos.length} proyectos DS19 en la Región Metropolitana, ${viviendas} viviendas declaradas. `}
        Datos de Minvu, Minsal, Mineduc y Red Movilidad, con enlace y fecha. La familia de ejemplo es ficticia. Prototipo independiente: no dice si calificas ni si hay cupo, y no pide RUT ni ClaveÚnica.
      </p>
    </div>
  )
}
