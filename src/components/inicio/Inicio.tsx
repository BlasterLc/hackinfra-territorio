import type { Datos } from '../../../lib/comparar'
import { pesos } from '../../../lib/formato'

type Props = { datos: Datos | null; onEjemplo: () => void; onModo: (m: 'formulario' | 'voz' | 'chat') => void }

const PASITOS = [
  ['Tu subsidio', 'Tu tramo, ahorro y situación del subsidio, y qué pide el programa.'],
  ['Tu ficha', 'Lo declarado, qué falta y un código QR para el Serviu.'],
  ['Tu vida hoy', 'Dónde viven, quién trabaja o estudia y a qué hora.'],
  ['Proyectos y comparación', 'Hasta 3 proyectos DS19 contra tu día de hoy.'],
]

export default function Inicio({ datos, onEjemplo, onModo }: Props) {
  const miles = (n: number) => pesos(n).slice(1)
  return (
    <>
      <div className="columnas portada" style={{ alignItems: 'center' }}>
        <div>
          <h1>Encuentra el subsidio que se ajusta a <em>tu familia</em> y deja tu ficha lista</h1>
          <p style={{ fontSize: '1.2rem' }}>Te mostramos qué pide el programa, qué se cumple según lo que declaras y qué falta.
            Después puedes ver cómo cambiaría tu día en cada proyecto.</p>
          <button type="button" className="llamado" onClick={onEjemplo}>Ver con una familia de ejemplo</button>
          <p className="nota">La familia de ejemplo es ficticia. Prototipo independiente: no dice si calificas ni si hay cupo, y no pide RUT ni ClaveÚnica.</p>
        </div>
        <div>
          <h2>Cuéntanos de tu familia</h2>
          <button type="button" className="modo principal" onClick={() => onModo('formulario')}><strong>Con un formulario</strong><span>Tu tramo, ahorro y situación del subsidio.</span></button>
          <button type="button" className="modo" onClick={() => onModo('voz')}><strong>Hablando</strong><span>Lo usarás en «Tu vida hoy», después de revisar tu subsidio. El audio pasa por ElevenLabs.</span></button>
          <button type="button" className="modo" onClick={() => onModo('chat')}><strong>Chateando</strong><span>Lo usarás en «Tu vida hoy», después de revisar tu subsidio. Lo que escribes pasa por ElevenLabs.</span></button>
        </div>
      </div>
      <div className="pasitos">
        {PASITOS.map(([t, d], n) => <div key={t} className="tarjeta"><span className="numero">{n + 1}</span><b>{t}</b><span className="nota">{d}</span></div>)}
      </div>
      {datos && (
        <div className="banda">
          <div><strong>{datos.proyectos.length}</strong>proyectos DS19 en la Región Metropolitana</div>
          <div><strong>{miles(datos.proyectos.reduce((a, p) => a + p.viviendas, 0))}</strong>viviendas declaradas</div>
          <p style={{ flex: '1 1 18rem' }}>Datos de Minvu, Minsal, Mineduc y Red Movilidad, cada uno con enlace y fecha de consulta.</p>
        </div>
      )}
    </>
  )
}
