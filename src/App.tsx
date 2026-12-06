import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { cargarDatos, contarProyectos } from '../lib/cliente'
import type { Datos } from '../lib/comparar'
import { FAMILIA_EJEMPLO, FICHA_VACIA, PROYECTOS_EJEMPLO, esFamiliaEjemplo } from '../lib/ejemplo'
import { estadoGuardado, hayAlgoPropio } from '../lib/perfil'
import { alternarProyecto, cargarFicha, cargarSeleccion, nombresDS49, PASOS_FLUJO, PASO_DEL_EJEMPLO, type Paso } from '../lib/estado'
import { aceptar, cargarConsentimiento, conConsentimiento, retirar, SIN_CONSENTIMIENTO, type Cual } from '../lib/consentimiento'
import type { Ficha } from '../lib/tipos'
import TusDatos from './components/datos/TusDatos'
import Comparar from './components/comparar/Comparar'
import Cabecera from './components/comun/Cabecera'
import Formulario from './components/formulario/Formulario'
import Agregado from './components/agregado/Agregado'
import Inicio from './components/inicio/Inicio'
import Perfil from './components/perfil/Perfil'
import Proyectos from './components/proyectos/Proyectos'
import Serviu from './components/serviu/Serviu'
import QueHago from './components/siguiente/QueHago'
import Subsidio from './components/subsidio/Subsidio'

// El paquete de voz solo se descarga si alguien lo usa.
const Conversacion = lazy(() => import('./components/voz/Conversacion'))
type Modo = 'formulario' | 'voz' | 'chat'
const MODOS: [Modo, string][] = [['formulario', 'Formulario'], ['voz', 'Hablando'], ['chat', 'Chateando']]

export default function App() {
  const [modo, setModo] = useState<Modo>('formulario')
  const [paso, setPaso] = useState<Paso>('modo')
  const [ficha, setFicha] = useState<Ficha>(() => cargarFicha(localStorage.getItem('ficha')))
  const [seleccion, setSeleccion] = useState<string[]>(() => cargarSeleccion(localStorage.getItem('proyectos')))
  const [consentimiento, setConsentimiento] = useState(() => cargarConsentimiento(localStorage.getItem('consentimiento')))
  const [datos, setDatos] = useState<Datos | null>(null)
  const [conteo, setConteo] = useState<{ proyectos: number; viviendas: number; ds49: number; comunas: number } | null>(null)
  const [fallo, setFallo] = useState(false)
  const esServiu = location.pathname === '/serviu'

  // La página del Serviu no toca la ficha guardada en ese equipo.
  useEffect(() => { if (!esServiu) localStorage.setItem('ficha', JSON.stringify(ficha)) }, [ficha])
  useEffect(() => { if (!esServiu) localStorage.setItem('proyectos', JSON.stringify(seleccion)) }, [seleccion])
  useEffect(() => { if (!esServiu) localStorage.setItem('consentimiento', JSON.stringify(consentimiento)) }, [consentimiento])
  // La portada solo cuenta los proyectos. Los datos completos se bajan al salir de ella (o en /serviu).
  const necesitaDatos = esServiu || paso !== 'modo'
  useEffect(() => { if (necesitaDatos && !datos) cargarDatos().then(setDatos).catch(() => setFallo(true)) }, [necesitaDatos])
  useEffect(() => { if (!necesitaDatos) contarProyectos().then(setConteo) }, [])
  const primera = useRef(true)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${PASOS_FLUJO.find(([id]) => id === paso)?.[1] ?? 'Inicio'} · Llave en mano`
    // El botón pulsado desaparece al cambiar de paso: el foco pasa al título para que se anuncie la pantalla nueva.
    if (primera.current) { primera.current = false; return }
    const h1 = document.querySelector<HTMLElement>('main h1')
    if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }) }
  }, [paso])

  if (esServiu) return <Serviu fragmento={location.hash} datos={datos} />

  const elegir = (id: string) => setSeleccion(s => alternarProyecto(s, id))
  const usarEjemplo = () => {
    if (hayAlgoPropio(ficha) && !window.confirm('El ejemplo reemplaza la ficha guardada en este navegador. ¿Continuar?')) return
    setFicha(FAMILIA_EJEMPLO); setSeleccion(PROYECTOS_EJEMPLO); setPaso(PASO_DEL_EJEMPLO)
  }
  const borrar = () => {
    if (!window.confirm('Se borran tu ficha y tus proyectos elegidos de este navegador. ¿Continuar?')) return
    setFicha(FICHA_VACIA); setSeleccion([]); setConsentimiento(SIN_CONSENTIMIENTO); setModo('formulario'); setPaso('subsidio')
  }
  // «Empezar» no hereda el ejemplo que alguien probó antes en este navegador; los datos propios no se tocan.
  const empezar = () => {
    if (estadoGuardado(ficha) === 'ejemplo') { setFicha(FICHA_VACIA); setSeleccion([]); setConsentimiento(SIN_CONSENTIMIENTO) }
    setPaso('subsidio')
  }
  const consentir = (c: Cual) => setConsentimiento(x => aceptar(x, c, new Date()))
  const retirarConsentimiento = (c: Cual) => {
    setConsentimiento(x => retirar(x, c))
    if (c === 'postulacion') setFicha(f => ({ ...f, postulacion: FICHA_VACIA.postulacion }))
  }
  // Los datos de postulación solo cuentan con consentimiento.
  const fichaVista = conConsentimiento(ficha, consentimiento)
  const espera = fallo ? <p role="alert">No pudimos cargar los datos. Recarga la página.</p> : <p role="status">Cargando datos…</p>

  return (
    <>
      <Cabecera paso={paso} onPaso={setPaso} />
      <main>
        {paso === 'modo' && <Inicio conteo={conteo} onEjemplo={usarEjemplo} onEmpezar={empezar} propia={estadoGuardado(ficha) === 'propio'} onEmpezarDeCero={borrar} onAgregado={() => setPaso('agregado')} />}

        {paso === 'subsidio' && <Subsidio ficha={ficha} fichaVista={fichaVista} onCambio={setFicha} consentido={!!consentimiento.postulacion || esFamiliaEjemplo(ficha)} onConsentir={() => consentir('postulacion')} onFicha={() => setPaso('ficha')} />}

        {paso === 'ficha' && (
          <>
            <div><h1>Tu vida hoy</h1><p className="nota">Puedes cambiar entre formulario, voz y chat sin perder lo anotado.</p></div>
            <div className="fila" role="group" aria-label="Cómo quieres contarlo">
              {MODOS.map(([id, nombre]) => <button key={id} type="button" aria-pressed={modo === id} onClick={() => setModo(id)}>{nombre}</button>)}
            </div>
            {modo === 'formulario' ? <Formulario ficha={ficha} onCambio={setFicha} onConfirmar={() => setPaso('proyectos')} onBorrar={borrar} /> : (
              <Suspense fallback={<p role="status">Cargando…</p>}>
                <Conversacion modo={modo} dictado={!!consentimiento.dictado && !!consentimiento.postulacion} puedeDictar={!!consentimiento.postulacion} onDictado={si => (si ? consentir('dictado') : retirarConsentimiento('dictado'))} consentido={!!consentimiento.voz} onConsentir={() => consentir('voz')} ficha={ficha} onCambio={setFicha} onConfirmar={() => setPaso('proyectos')} onFormulario={() => setModo('formulario')} />
              </Suspense>
            )}
          </>
        )}

        {paso === 'proyectos' && (!datos ? espera : (
          <Proyectos datos={datos} ficha={ficha} seleccion={seleccion} onElegir={elegir}
            onFicha={() => setPaso('ficha')} onComparar={() => setPaso('comparar')} />
        ))}

        {paso === 'comparar' && (!datos ? espera : (
          <Comparar datos={datos} ficha={ficha} seleccion={seleccion} onCambio={setFicha}
            onFicha={() => setPaso('ficha')} onProyectos={() => setPaso('proyectos')} onSiguiente={() => setPaso('siguiente')} />
        ))}

        {paso === 'agregado' && <Agregado onVolver={() => setPaso('modo')} />}
        {paso === 'perfil' && (!datos ? espera : (
          <Perfil datos={datos} ficha={fichaVista} seleccion={seleccion} onFicha={() => setPaso('ficha')} onProyectos={() => setPaso('proyectos')}
            onComparar={() => setPaso('comparar')} onSiguiente={() => setPaso('siguiente')} onEjemplo={usarEjemplo} onBorrar={borrar} />
        ))}

        {paso === 'siguiente' && <QueHago ficha={fichaVista} seleccion={seleccion} onMinvuConecta={consentimiento.postulacion ? () => setFicha(f => ({ ...f, postulacion: { ...f.postulacion, minvuConecta: true } })) : undefined} ds49={datos ? nombresDS49(datos.proyectos, seleccion) : []} qrConsentido={!!consentimiento.qr} onConsentirQr={() => consentir('qr')} onSubsidio={() => setPaso('subsidio')} onComparar={() => setPaso('comparar')} />}
      </main>
      <TusDatos consentimiento={consentimiento} onRetirar={retirarConsentimiento} onBorrar={borrar} />
    </>
  )
}
