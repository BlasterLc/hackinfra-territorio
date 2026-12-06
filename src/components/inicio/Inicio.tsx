import { pesos } from '../../../lib/formato'

type Props = { conteo: { proyectos: number; viviendas: number; ds49: number } | null; onEjemplo: () => void; onEmpezar: () => void }

// Portada corta: un mensaje y un llamado. Cómo contar el día a día se elige más adelante, en «Tu vida hoy».
export default function Inicio({ conteo, onEjemplo, onEmpezar }: Props) {
  const viviendas = conteo ? pesos(conteo.viviendas).slice(1) : null

  return (
    <div className="portada con-vista">
      <h1>Mira cómo cambia <em>tu día</em> en un proyecto con subsidio y deja tu ficha lista</h1>
      <p style={{ fontSize: '1.2rem' }}>Elige hasta tres proyectos y compara tu viaje de hoy con el de allá. Además te mostramos qué pide el programa, qué se cumple según lo que declaras y qué falta.</p>
      <div className="fila">
        <button type="button" className="llamado" onClick={onEmpezar}>Empezar</button>
        <button type="button" className="enlace" onClick={onEjemplo}>Ver un ejemplo</button>
      </div>
      <ol className="tira" aria-label="Los pasos">
        <li>Tu subsidio</li><li>Tu vida hoy</li><li>Compara proyectos</li><li>Tu ficha</li>
      </ol>
      <p className="nota">
        {conteo && `${conteo.proyectos} proyectos de vivienda con subsidio en la Región Metropolitana, ${viviendas} viviendas declaradas. `}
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
