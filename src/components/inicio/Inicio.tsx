import Preguntas from './Preguntas'
import { EJEMPLO_PORTADA } from '../../../lib/ejemplo-portada'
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
      </div>
      {propia && (
        <p className="nota">Tienes una ficha guardada en este navegador. <button type="button" className="enlace" onClick={onEmpezar}>Seguir con mi ficha</button> · <button type="button" className="enlace" onClick={onEmpezarDeCero}>Empezar de cero</button></p>
      )}
      <figure className="vista-previa" aria-label="Así se ve el resultado, con una familia de ejemplo">
        <div className="tarjeta">
          <h2>Así se ve el resultado</h2>
          <p className="proyecto-ej"><strong>{EJEMPLO_PORTADA.proyecto}</strong> · {EJEMPLO_PORTADA.comuna}</p>
          <div className="barras-ejemplo">
            <div className="barra-fila"><span>Hoy</span><div className="pista"><div className="barra-hoy" style={{ width: '100%' }} /></div><b>{EJEMPLO_PORTADA.hoy} h al año</b></div>
            <div className="barra-fila"><span>Allá</span><div className="pista"><div className="barra-alla" style={{ width: `${Math.round((EJEMPLO_PORTADA.alla / EJEMPLO_PORTADA.hoy) * 100)}%` }} /></div><b>{EJEMPLO_PORTADA.alla} h al año</b></div>
          </div>
          <p className="resultado-ej">{EJEMPLO_PORTADA.menos} horas menos al año viajando que hoy (estimado).</p>
        </div>
        <figcaption className="nota">Ilustración con una familia ficticia. El tiempo de viaje es una estimación; el orden no dice cuál te conviene.</figcaption>
      </figure>
      <p className="escala-problema">
        <strong>44.243</strong> subsidios de vivienda otorgados entre 2021 y 2026 siguen sin aplicar en Chile.
        {conteo && <> Y hay proyectos con subsidio en solo <strong>{conteo.comunas} de {COMUNAS_RM}</strong> comunas de la Región Metropolitana.</>}
        {' '}<button type="button" className="enlace" onClick={onAgregado}>Dónde se ahorra más tiempo</button>
      </p>
      <p className="nota">
        {conteo && `${conteo.proyectos} proyectos de vivienda con subsidio en la Región Metropolitana, ${viviendas} viviendas declaradas. `}
        Datos de Minvu, Minsal, Mineduc y Red Movilidad, con enlace y fecha. Subsidios sin aplicar: presentación del Minvu ante la Cámara, 15-sep-2026 (<a href="https://www.camara.cl/cms/?p=99441" target="_blank" rel="noreferrer">ver fuente</a>).
      </p>
      <Preguntas />
    </div>
  )
}
