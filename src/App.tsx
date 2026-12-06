import { useEffect, useState } from 'react'
import { FAMILIA_EJEMPLO, POSTULACION_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { alternarProyecto, cargarFicha, type Paso } from '../lib/estado'
import type { Ficha, Proyecto } from '../lib/tipos'
import VistaBarrio from './components/comparar/VistaBarrio'
import FichaServiu from './components/ficha/FichaServiu'
import Formulario from './components/formulario/Formulario'
import ListaProyectos from './components/mapa/ListaProyectos'
import Mapa from './components/mapa/Mapa'
import Subsidio from './components/subsidio/Subsidio'

const PASOS: [Paso, string][] = [
  ['modo', 'Inicio'], ['subsidio', 'Tu subsidio'], ['ficha', 'Tu ficha'],
  ['familia', 'Tu vida hoy'], ['proyectos', 'Proyectos'], ['comparar', 'Comparar'],
]

export default function App() {
  const [paso, setPaso] = useState<Paso>('modo')
  const [ficha, setFicha] = useState<Ficha>(() => cargarFicha(localStorage.getItem('ficha')))
  const [seleccion, setSeleccion] = useState<string[]>([])
  const [proyectos, setProyectos] = useState<Proyecto[] | null>(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => { localStorage.setItem('ficha', JSON.stringify(ficha)) }, [ficha])
  useEffect(() => {
    fetch('/data/proyectos.json')
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setProyectos)
      .catch(() => setFallo(true))
  }, [])

  const elegir = (id: string) => setSeleccion(s => alternarProyecto(s, id))
  const usarEjemplo = () => { setFicha({ ...FAMILIA_EJEMPLO, postulacion: POSTULACION_EJEMPLO }); setSeleccion(PROYECTOS_EJEMPLO); setPaso('subsidio') }

  return (
    <main>
      <h1>Hogar Ideal</h1>
      <nav aria-label="Pasos" className="no-imprimir">
        {PASOS.map(([id, nombre]) => (
          <button key={id} type="button" aria-current={paso === id ? 'step' : undefined} onClick={() => setPaso(id)}>{nombre}</button>
        ))}
      </nav>

      {paso === 'modo' && (
        <section>
          <p>Te ayudamos a encontrar el subsidio que se ajusta a tu familia y a dejar tu ficha lista para el Serviu. Después puedes ver cómo cambiaría tu vida en cada proyecto.</p>
          <h2>¿Cómo quieres contarnos de tu familia?</h2>
          <div className="opciones">
            <button type="button" disabled>Hablando (pronto)</button>
            <button type="button" disabled>Chateando (pronto)</button>
            <button type="button" onClick={() => setPaso('subsidio')}>Formulario</button>
            <button type="button" onClick={usarEjemplo}>Ver con una familia de ejemplo</button>
          </div>
        </section>
      )}

      {paso === 'subsidio' && <Subsidio ficha={ficha} onCambio={setFicha} onSiguiente={() => setPaso('ficha')} />}

      {paso === 'ficha' && (
        <FichaServiu ficha={ficha} seleccion={seleccion} onAtras={() => setPaso('subsidio')} onSiguiente={() => setPaso('familia')} />
      )}

      {paso === 'familia' && (
        <section>
          <h2>Tu vida hoy</h2>
          <p>Ahora que tu ficha está lista, cuéntanos cómo te mueves hoy para compararlo con la vida en cada proyecto.</p>
          <Formulario ficha={ficha} onCambio={setFicha} onConfirmar={() => setPaso('proyectos')} />
        </section>
      )}

      {paso === 'proyectos' && (
        <section>
          <h2>Proyectos DS19</h2>
          {fallo && <p role="alert">No pudimos cargar los proyectos.</p>}
          {!fallo && !proyectos && <p role="status">Cargando proyectos…</p>}
          {proyectos && (
            <div className="dos">
              <Mapa puntos={proyectos.map(p => ({ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` }))}
                seleccion={seleccion} onElegir={elegir} onClicMapa={() => {}} />
              <ListaProyectos proyectos={proyectos} seleccion={seleccion} onElegir={elegir} />
            </div>
          )}
          <button type="button" disabled={seleccion.length === 0} onClick={() => setPaso('comparar')}>Comparar</button>
        </section>
      )}

      {paso === 'comparar' && (
        <section>
          <h2>Un día en tu nueva vida</h2>
          {fallo && <p role="alert">No pudimos cargar los proyectos.</p>}
          {!fallo && !proyectos && <p role="status">Cargando proyectos…</p>}
          {proyectos && (seleccion.length > 0
            ? <VistaBarrio proyectos={proyectos.filter(p => seleccion.includes(p.id))} />
            : <p>Aún no eliges proyectos. <button type="button" onClick={() => setPaso('proyectos')}>Elegir proyectos</button></p>)}
          <p>Los costos y los tiempos de la comparación están en construcción.</p>
          <button type="button" onClick={() => setPaso('ficha')}>Volver a mi ficha para el Serviu</button>
        </section>
      )}

      <footer className="no-imprimir"><small>Prototipo. No dice si calificas ni si hay cupo.</small></footer>
    </main>
  )
}
