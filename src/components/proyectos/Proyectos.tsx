import { useEffect, useMemo, useState } from 'react'
import { entornoDe } from '../../../lib/cliente'
import { etiquetaPrograma, notaTiempos } from '../../../lib/formato'
import type { Datos } from '../../../lib/comparar'
import { escenario } from '../../../lib/calculos'
import { MAXIMO_PROYECTOS, filtrarPorComuna, proyectosVisibles } from '../../../lib/estado'
import { tonoDe } from '../../../lib/mapa'
import { metroDe } from '../../../lib/metro'
import { ordenarProyectos, type Criterio } from '../../../lib/orden'
import { filasRanking, mejorOpcion, type FilaRanking } from '../../../lib/ranking-vista'
import type { Entorno, Ficha, Proyecto } from '../../../lib/tipos'
import { faltantesMinimos } from '../../../lib/validar-ficha'
import Mapa from '../mapa/MapaLazy'

type Props = { datos: Datos; ficha: Ficha; seleccion: string[]; onElegir: (id: string) => void; onFicha: () => void; onComparar: () => void }

const TITULOS: Record<Criterio, string> = { horas: 'Según tiempo de viaje estimado', costo: 'Según gasto estimado en moverse' }

export default function Proyectos({ datos: todos, ficha, seleccion, onElegir, onFicha, onComparar }: Props) {
  const completa = faltantesMinimos(ficha).length === 0
  // Los comités DS49 no son oferta abierta: por defecto no están en la lista ni en el mapa.
  const [conDS49, setConDS49] = useState(false)
  const datos = useMemo(() => ({ ...todos, proyectos: proyectosVisibles(todos.proyectos, conDS49, seleccion) }), [todos, conDS49, seleccion])
  // En el teléfono se muestran pocos proyectos para no hacer una página interminable.
  const [verTodos, setVerTodos] = useState(false)
  const movil = typeof matchMedia === 'function' && matchMedia('(max-width: 40rem)').matches
  const limite = movil && !verTodos ? 8 : Infinity
  const [criterio, setCriterio] = useState<Criterio | null>(completa ? 'horas' : null)
  const [comuna, setComuna] = useState('')
  const [entornoHoy, setEntornoHoy] = useState<Entorno | null>(null)
  useEffect(() => {
    let vivo = true
    if (ficha.hogar) entornoDe(ficha.hogar, datos).then(e => { if (vivo) setEntornoHoy(e) })
    return () => { vivo = false }
  }, [ficha.hogar?.lat, ficha.hogar?.lon])

  const orden = useMemo(() => (completa && criterio ? ordenarProyectos(ficha, datos, entornoHoy, criterio) : null), [ficha, datos, entornoHoy, criterio, completa])
  const ranking = orden && criterio ? filasRanking(orden, escenario(ficha, { id: 'hoy', entorno: entornoHoy }, datos.precios, datos.red), criterio, comuna) : null
  const filas = new Map([...(ranking?.puestos ?? []), ...(ranking?.sinDato ?? [])].map(r => [r.proyecto.id, r]))
  const capas = useMemo(() => ({
    metro: datos.red ? metroDe(datos.red.cruda) : undefined,
    colegios: datos.colegios.filter(c => c.regular !== false).map(c => c.punto),
    salud: datos.salud.map(s => s.punto),
  }), [datos.red, datos.colegios, datos.salud])
  const puntos = useMemo(() => datos.proyectos.map(p => {
    const r = filas.get(p.id)
    return { id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}`, tono: tonoDe(r?.cambio), accion: seleccion.includes(p.id) ? 'Quitar de mi comparación' : 'Elegir este proyecto',
      detalle: [etiquetaPrograma(p), `${p.viviendas} viviendas · ${p.estadoObra}`, r?.cambio?.texto].filter(Boolean).join(' · ') }
  }), [datos, ranking, seleccion])
  const comunas = [...new Set(datos.proyectos.map(p => p.comuna))].sort((a, b) => a.localeCompare(b, 'es'))
  const lleno = seleccion.length >= MAXIMO_PROYECTOS

  const item = (p: Proyecto, r?: FilaRanking) => {
    const elegido = seleccion.includes(p.id)
    return (
      <li key={p.id}>
        <label className={elegido ? 'proyecto elegido' : 'proyecto'}>
          <input type="checkbox" checked={elegido} disabled={!elegido && lleno} onChange={() => onElegir(p.id)} />
          {r?.puesto && <b className="puesto">{r.puesto}</b>}
          <span>
            <strong>{p.nombre}</strong>
            <small>{etiquetaPrograma(p) ? `${etiquetaPrograma(p)} · ` : ''}{p.comuna} · {p.viviendas} viviendas · {p.estadoObra} ({p.anio}){r ? ` · ${r.detalle}` : ` · ${p.tipoVivienda}`}</small>
          </span>
          {r?.cambio && <span className={`chip ${r.cambio.mejora ? 'mejora' : 'peor'}`}>{r.cambio.texto}</span>}
        </label>
      </li>
    )
  }

  return (
    <>
      <div><h1>{completa ? 'Proyectos para tu familia' : 'Proyectos'}</h1><p className="nota">Elige hasta {MAXIMO_PROYECTOS}. Fuente: Minvu. Los DS49 son proyectos de comités ya conformados: no son oferta abierta. Confirma disponibilidad con la inmobiliaria o el Serviu.</p></div>
      {completa ? (
        <div className="fila" role="group" aria-label="Orden de la lista">
          {(['horas', 'costo'] as const).map(c => <button key={c} type="button" aria-pressed={criterio === c} onClick={() => setCriterio(c)}>{TITULOS[c]}</button>)}
          <button type="button" aria-pressed={criterio === null} onClick={() => setCriterio(null)}>Sin ordenar</button>
        </div>
      ) : <p className="fila">Para ordenarlos según tu familia, <button type="button" onClick={onFicha}>completa tu ficha</button></p>}
      {criterio === 'horas' && ranking && mejorOpcion(ranking.puestos) && <p className="mejor-opcion">{mejorOpcion(ranking.puestos)}</p>}
      {criterio && completa && (
        <>
          <p className="nota">Valores estimados. El orden no dice cuál te conviene.{criterio === 'costo' ? ' Con la tarifa de transporte, muchos proyectos empatan en gasto.' : ''}</p>
          <details>
            <summary>Cómo se calculan los tiempos</summary>
            <p className="nota">{notaTiempos(!!datos.red)}</p>
          </details>
        </>
      )}

      <div className="columnas">
        <div className="ancha">
          <label className="casilla"><input type="checkbox" checked={conDS49} onChange={e => setConDS49(e.target.checked)} /> Incluir comités DS49 (no son oferta abierta)</label>
          <label className="campo" style={{ justifyContent: 'flex-start' }}>Comuna
            <select value={comuna} onChange={e => setComuna(e.target.value)}><option value="">Todas</option>{comunas.map(c => <option key={c}>{c}</option>)}</select>
          </label>
          <ul className="lista">
            {ranking ? ranking.puestos.slice(0, limite).map(r => item(r.proyecto, r)) : filtrarPorComuna(datos.proyectos, comuna).slice(0, limite).map(p => item(p))}
          </ul>
          {limite !== Infinity && <button type="button" onClick={() => setVerTodos(true)}>Ver más proyectos</button>}
          {ranking && ranking.sinDato.length > 0 && (
            <details>
              <summary>Sin dato para ordenar ({ranking.sinDato.length})</summary>
              <p className="nota">No es que queden últimos: falta información para estimarlos.</p>
              <ul className="lista">{ranking.sinDato.map(r => item(r.proyecto, r))}</ul>
            </details>
          )}
        </div>
        <div className="angosta">
          <Mapa puntos={puntos} seleccion={seleccion} onElegir={onElegir} onClicMapa={() => {}} capas={capas} />
          {ranking && (
            <>
              <ul className="leyenda-chips" aria-label="Qué significan los puntos del mapa">
                <li><span className="leyenda mejora" aria-hidden="true" />Baja tu viaje</li>
                <li><span className="leyenda peor" aria-hidden="true" />Lo sube</li>
                <li><span className="leyenda neutro" aria-hidden="true" />Sin estimación</li>
                <li><span className="leyenda elegida" aria-hidden="true" />Elegido</li>
              </ul>
              <p className="nota">Toca un punto para ver el detalle.</p>
            </>
          )}
        </div>
      </div>
      <div className="barra-comparar">
        <p role="status">{seleccion.length} de {MAXIMO_PROYECTOS} elegidos.</p>
        <button type="button" className="principal" disabled={seleccion.length === 0} onClick={onComparar}>Comparar</button>
      </div>
    </>
  )
}
