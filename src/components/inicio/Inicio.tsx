import Preguntas from './Preguntas'
import { COMUNAS_RM, pesos } from '../../../lib/formato'

type Props = { conteo: { proyectos: number; viviendas: number; ds49: number; comunas: number } | null; onEjemplo: () => void; onEmpezar: () => void; propia: boolean; onEmpezarDeCero: () => void; onAgregado: () => void }

// Portada corta: un mensaje y un llamado. Cómo contar el día a día se elige más adelante, en «Tu vida hoy».
export default function Inicio({ conteo, onEjemplo, onEmpezar, propia, onEmpezarDeCero, onAgregado }: Props) {
  const viviendas = conteo ? pesos(conteo.viviendas).slice(1) : null

  return (
    <div className="portada con-vista">
      <h1>Con tu subsidio, <em>un día distinto</em> en cada proyecto</h1>
      <p style={{ fontSize: '1.2rem' }}>Elige hasta tres proyectos y compara tu viaje de hoy con el de allá. Además te mostramos a qué programas podrías postular según lo que declaras, qué se cumple y qué falta.</p>
      <div className="fila">
        <button type="button" className="llamado" onClick={onEmpezar}>Empezar</button>
        <button type="button" className="enlace" onClick={onEjemplo}>Ver un ejemplo</button>
        <button type="button" className="enlace" onClick={onAgregado}>Dónde se ahorra más tiempo</button>
      </div>
      {propia && (
        <p className="nota">Tienes una ficha guardada en este navegador. <button type="button" className="enlace" onClick={onEmpezar}>Seguir con mi ficha</button> · <button type="button" className="enlace" onClick={onEmpezarDeCero}>Empezar de cero</button></p>
      )}
      <p className="escala-problema">
        <strong>44.243</strong> subsidios de vivienda otorgados entre 2021 y 2026 siguen sin aplicar en Chile.
        {conteo && <> Y hay proyectos con subsidio en solo <strong>{conteo.comunas} de {COMUNAS_RM}</strong> comunas de la Región Metropolitana.</>}
      </p>
      <ol className="tira" aria-label="Los pasos">
        <li>Tu subsidio</li><li>Tu vida hoy</li><li>Compara proyectos</li><li>Tu ficha</li>
      </ol>
      <p className="nota">
        {conteo && `${conteo.proyectos} proyectos de vivienda con subsidio en la Región Metropolitana, ${viviendas} viviendas declaradas. `}
        Datos de Minvu, Minsal, Mineduc y Red Movilidad, con enlace y fecha. Subsidios sin aplicar: presentación del Minvu ante la Cámara, 15-sep-2026 (<a href="https://www.camara.cl/cms/?p=99441" target="_blank" rel="noreferrer">ver fuente</a>).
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
      <Preguntas />
    </div>
  )
}
