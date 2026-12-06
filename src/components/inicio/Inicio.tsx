import { useRef, useState } from 'react'
import { pesos } from '../../../lib/formato'

type Modo = 'formulario' | 'voz' | 'chat'
type Props = { conteo: { proyectos: number; viviendas: number } | null; onEjemplo: () => void; onModo: (m: Modo) => void }

const OPCIONES: [Modo, string, string][] = [
  ['formulario', 'Con un formulario', 'Lo llenas tú, campo por campo.'],
  ['voz', 'Hablando', 'Hablarás con un asistente en «Tu vida hoy». El audio pasa por ElevenLabs.'],
  ['chat', 'Chateando', 'Escribirás con un asistente en «Tu vida hoy». Lo que escribes pasa por ElevenLabs.'],
]

// Portada corta: un mensaje y un llamado. Cómo contar el caso se elige al empezar.
export default function Inicio({ conteo, onEjemplo, onModo }: Props) {
  const [eligiendo, setEligiendo] = useState(false)
  const [modo, setModo] = useState<Modo | null>(null)
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  const viviendas = conteo ? pesos(conteo.viviendas).slice(1) : null

  // Grupo de opciones con las flechas del teclado: un solo tabulador y la flecha mueve y marca.
  const mover = (e: React.KeyboardEvent, n: number) => {
    const paso = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const sig = (n + paso + OPCIONES.length) % OPCIONES.length
    setModo(OPCIONES[sig][0]); botones.current[sig]?.focus()
  }

  if (eligiendo) {
    const activo = Math.max(0, OPCIONES.findIndex(([id]) => id === modo))
    return (
      <div className="eleccion">
        <h1 id="como-contar">¿Cómo quieres contarnos tu día a día?</h1>
        <p className="nota">Primero revisamos tu subsidio con un formulario corto. Después cuentas cómo es tu día: trabajo, estudios y traslados.</p>
        <div role="radiogroup" aria-labelledby="como-contar" className="eleccion">
          {OPCIONES.map(([id, titulo, detalle], n) => (
            <button key={id} ref={el => { botones.current[n] = el }} type="button" role="radio" aria-checked={modo === id} tabIndex={n === activo ? 0 : -1}
              className="modo" onClick={() => setModo(id)} onKeyDown={e => mover(e, n)}>
              <strong>{titulo}</strong><span>{detalle}</span>
            </button>
          ))}
        </div>
        <button type="button" className="principal ancho" disabled={!modo} onClick={() => modo && onModo(modo)}>Continuar</button>
        {!modo && <p className="nota">Elige una opción para continuar.</p>}
        <button type="button" className="enlace" onClick={() => setEligiendo(false)}>← Volver</button>
      </div>
    )
  }
  return (
    <div className="portada con-vista">
      <h1>Encuentra el subsidio que se ajusta a <em>tu familia</em> y deja tu ficha lista</h1>
      <p style={{ fontSize: '1.2rem' }}>Te mostramos qué pide el programa, qué se cumple según lo que declaras y qué falta. Después puedes ver cómo cambiaría tu día en cada proyecto.</p>
      <div className="fila">
        <button type="button" className="llamado" onClick={() => setEligiendo(true)}>Empezar</button>
        <button type="button" className="enlace" onClick={onEjemplo}>Ver un ejemplo</button>
      </div>
      <ol className="tira" aria-label="Los pasos">
        <li>Tu subsidio</li><li>Tu vida hoy</li><li>Compara proyectos</li><li>Tu ficha</li>
      </ol>
      <p className="nota">
        {conteo && `${conteo.proyectos} proyectos DS19 en la Región Metropolitana, ${viviendas} viviendas declaradas. `}
        Datos de Minvu, Minsal, Mineduc y Red Movilidad, con enlace y fecha. No dice si calificas ni si hay cupo, y no pide RUT ni ClaveÚnica.
      </p>
      <figure className="vista-previa" aria-label="Así se ve tu ficha, con una familia de ejemplo">
        <div className="tarjeta">
          <h2>Así se ve tu ficha</h2>
          <div className="requisito"><div>Tu hogar está dentro del 90% del Registro Social de Hogares</div><span className="chip cumple">Cumple según lo declarado</span></div>
          <div className="requisito"><div>Ahorro mínimo para sectores medios: 100 UF</div><span className="chip cumple">Cumple según lo declarado</span></div>
          <div className="requisito"><div>Núcleo familiar de 2 o más personas</div><span className="chip revisar">Por revisar</span></div>
          <div className="requisito"><div>Inscripción en Minvu Conecta</div><span className="chip falta_dato">Falta dato</span></div>
        </div>
        <figcaption className="nota">Ilustración con datos ficticios. Cada requisito lleva su fuente, y el Serviu confirma todo.</figcaption>
      </figure>
    </div>
  )
}
