import { decodificar } from '../../../lib/ficha-serviu'
import { FICHA_VACIA } from '../../../lib/ejemplo'
import { AVISO_PRIORIDAD, A_COMPROBAR, ETIQUETA_ESTADO, evaluarRequisitos } from '../../../lib/requisitos'

// Los textos salen de la lista completa de requisitos; el enlace solo trae id y estado.
const TEXTOS = new Map(evaluarRequisitos(FICHA_VACIA).map(r => [r.id, r]))

export default function VistaServiu() {
  const datos = decodificar(window.location.hash.replace(/^#d=/, ''))
  if (!datos) return <main><h1>Hogar Ideal: ficha de la familia</h1><p role="alert">Este enlace no trae una ficha válida. Pídale a la familia que genere el código de nuevo.</p></main>

  return (
    <main>
      <h1>Hogar Ideal: ficha de la familia</h1>
      <p><strong>Declarada por la familia, no verificada.</strong> No trae nombre, RUT, ubicaciones ni gastos: identifique a la persona y compruebe todo.</p>

      <h2>Requisitos, según lo declarado</h2>
      <ul className="requisitos">
        {datos.requisitos.map(({ id, estado }) => {
          const r = TEXTOS.get(id)
          return r ? <li key={id} className={`requisito ${estado}`}><strong>{ETIQUETA_ESTADO[estado]}.</strong> {r.texto}</li> : null
        })}
      </ul>

      <h2>Subsidio sin aplicar</h2>
      <p>{datos.subsidioSinAplicar === null ? 'No lo declaró.' : datos.subsidioSinAplicar ? 'Declara tener uno sin aplicar.' : 'Declara no tener uno.'}</p>
      {datos.subsidioSinAplicar && <p role="note">{AVISO_PRIORIDAD.texto}</p>}

      <h2>Proyectos de interés</h2>
      {datos.proyectos.length ? <ul>{datos.proyectos.map(id => <li key={id}>Proyecto {id}</li>)}</ul> : <p>Aún no eligió proyectos.</p>}

      <h2>Para comprobar con la persona</h2>
      <p>La ficha no trae estos datos:</p>
      <ul>{A_COMPROBAR.map(d => <li key={d.texto}>{d.texto}</li>)}</ul>
    </main>
  )
}
