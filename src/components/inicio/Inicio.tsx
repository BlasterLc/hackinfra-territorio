import type { Datos } from '../../../lib/comparar'
import { pesos } from '../../../lib/formato'

type Props = { datos: Datos | null; onEjemplo: () => void; onModo: (m: 'formulario' | 'voz' | 'chat') => void }

const PASITOS = [
  ['Tu familia', 'Dónde viven, quién trabaja o estudia y a qué hora.'],
  ['Elige proyectos', 'Hasta 3 proyectos de vivienda con subsidio DS19.'],
  ['Compara tu día', 'Horarios, gasto en moverte, salud, colegios y riesgo.'],
  ['Da el siguiente paso', 'Requisitos con su fuente y una ficha con código QR para el Serviu.'],
]

export default function Inicio({ datos, onEjemplo, onModo }: Props) {
  const miles = (n: number) => pesos(n).slice(1)
  return (
    <>
      <div className="columnas portada" style={{ alignItems: 'center' }}>
        <div>
          <h1>¿Cómo cambiaría <em>tu día</em> si vivieras ahí?</h1>
          <p style={{ fontSize: '1.2rem' }}>Compara tu vida de hoy con la vida en proyectos de vivienda con subsidio: a qué hora saldrías,
            cuánto gastarías en moverte y qué tendrías cerca.</p>
          <button type="button" className="llamado" onClick={onEjemplo}>Ver con una familia de ejemplo</button>
          <p className="nota">La familia de ejemplo es ficticia. Prototipo independiente: no dice si calificas ni si hay cupo, y no pide RUT ni ClaveÚnica.</p>
        </div>
        <div>
          <h2>Cuéntanos de tu familia</h2>
          <button type="button" className="modo principal" onClick={() => onModo('formulario')}><strong>Con un formulario</strong><span>Marca los lugares en el mapa.</span></button>
          <button type="button" className="modo" onClick={() => onModo('voz')}><strong>Hablando</strong><span>El audio pasa por ElevenLabs.</span></button>
          <button type="button" className="modo" onClick={() => onModo('chat')}><strong>Chateando</strong><span>El mismo asistente, por escrito.</span></button>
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
