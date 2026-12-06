import { useEffect, useState } from 'react'
import { cargarDatos } from '../lib/cliente'
import type { Datos } from '../lib/comparar'
import { FAMILIA_EJEMPLO, PROYECTOS_EJEMPLO } from '../lib/ejemplo'
import { alternarProyecto, cargarFicha, type Paso } from '../lib/estado'
import type { Ficha } from '../lib/tipos'
import Comparar from './components/comparar/Comparar'
import Cabecera from './components/comun/Cabecera'
import Formulario from './components/formulario/Formulario'
import Inicio from './components/inicio/Inicio'
import ListaProyectos from './components/mapa/ListaProyectos'
import Mapa from './components/mapa/Mapa'
import Serviu from './components/serviu/Serviu'
import QueHago from './components/siguiente/QueHago'

export default function App() {
  const [paso, setPaso] = useState<Paso>('modo')
  const [ficha, setFicha] = useState<Ficha>(() => cargarFicha(localStorage.getItem('ficha')))
  const [seleccion, setSeleccion] = useState<string[]>([])
  const [datos, setDatos] = useState<Datos | null>(null)
  const [fallo, setFallo] = useState(false)
  const esServiu = location.pathname === '/serviu'

  // La página del Serviu no toca la ficha guardada en ese equipo.
  useEffect(() => { if (!esServiu) localStorage.setItem('ficha', JSON.stringify(ficha)) }, [ficha])
  useEffect(() => { cargarDatos().then(setDatos).catch(() => setFallo(true)) }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [paso])

  if (esServiu) return <Serviu fragmento={location.hash} datos={datos} />

  const elegir = (id: string) => setSeleccion(s => alternarProyecto(s, id))
  const usarEjemplo = () => { setFicha(FAMILIA_EJEMPLO); setSeleccion(PROYECTOS_EJEMPLO); setPaso('comparar') }
  const espera = fallo ? <p role="alert">No pudimos cargar los datos. Recarga la página.</p> : <p role="status">Cargando datos…</p>

  return (
    <>
      <Cabecera paso={paso} onPaso={setPaso} />
      <main>
        {paso === 'modo' && <Inicio datos={datos} onEjemplo={usarEjemplo} onFormulario={() => setPaso('ficha')} />}

        {paso === 'ficha' && (
          <>
            <div><h1>Mi familia hoy</h1><p className="nota">Lo mínimo toma menos de un minuto.</p></div>
            <Formulario ficha={ficha} onCambio={setFicha} onConfirmar={() => setPaso('proyectos')} />
          </>
        )}

        {paso === 'proyectos' && (!datos ? espera : (
          <>
            <div><h1>Proyectos DS19</h1><p className="nota">Elige hasta 3.</p></div>
            <div className="dos">
              <Mapa puntos={datos.proyectos.map(p => ({ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` }))}
                seleccion={seleccion} onElegir={elegir} onClicMapa={() => {}} />
              <ListaProyectos proyectos={datos.proyectos} seleccion={seleccion} onElegir={elegir} />
            </div>
            <button type="button" className="principal ancho" disabled={seleccion.length === 0} onClick={() => setPaso('comparar')}>Comparar</button>
          </>
        ))}

        {paso === 'comparar' && (!datos ? espera : (
          <Comparar datos={datos} ficha={ficha} seleccion={seleccion} onCambio={setFicha}
            onFicha={() => setPaso('ficha')} onProyectos={() => setPaso('proyectos')} onSiguiente={() => setPaso('siguiente')} />
        ))}

        {paso === 'siguiente' && <QueHago ficha={ficha} seleccion={seleccion} onFicha={() => setPaso('ficha')} />}
      </main>
      <footer>Prototipo. No dice si calificas ni si hay cupo.</footer>
    </>
  )
}
