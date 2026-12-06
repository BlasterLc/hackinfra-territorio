import { useState } from 'react'
import type { Datos } from '../../../lib/comparar'
import { pesos } from '../../../lib/formato'

type Props = { datos: Datos | null; onEjemplo: () => void; onModo: (m: 'formulario' | 'voz' | 'chat') => void }

// Portada corta: un mensaje y un llamado. Cómo contar el caso se elige al empezar.
export default function Inicio({ datos, onEjemplo, onModo }: Props) {
  const [eligiendo, setEligiendo] = useState(false)
  const viviendas = datos ? pesos(datos.proyectos.reduce((a, p) => a + p.viviendas, 0)).slice(1) : null
  if (eligiendo) {
    return (
      <div className="eleccion">
        <h1>¿Cómo quieres contarnos de tu familia?</h1>
        <button type="button" className="modo principal" onClick={() => onModo('formulario')}><strong>Con un formulario</strong><span>Tu tramo, ahorro y situación del subsidio.</span></button>
        <button type="button" className="modo" onClick={() => onModo('voz')}><strong>Hablando</strong><span>Lo usarás en «Tu vida hoy», después de revisar tu subsidio. El audio pasa por ElevenLabs.</span></button>
        <button type="button" className="modo" onClick={() => onModo('chat')}><strong>Chateando</strong><span>Lo usarás en «Tu vida hoy», después de revisar tu subsidio. Lo que escribes pasa por ElevenLabs.</span></button>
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
