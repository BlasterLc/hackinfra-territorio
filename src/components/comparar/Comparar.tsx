import { useEffect, useState } from 'react'
import { directoEntre, entornoDe, pedirResumen } from '../../../lib/cliente'
import { comparar, type Datos } from '../../../lib/comparar'
import { barrasResultado } from '../../../lib/barras'
import { lineaDelDia } from '../../../lib/dia'
import { AVISO_DS49, etiquetaPrograma, metros, notaSupuesto, notaTiempos, pesos, titularAnual } from '../../../lib/formato'
import { filasComparacion } from '../../../lib/tabla'
import type { Entorno, Escenario, Ficha, Punto } from '../../../lib/tipos'
import { faltantesMinimos, numeroOpcional } from '../../../lib/validar-ficha'
import LineaDia from './LineaDia'
import Recorridos from './Recorridos'
import VistaBarrio from './VistaBarrio'

type Props = { datos: Datos; ficha: Ficha; seleccion: string[]; onCambio: (f: Ficha) => void; onFicha: () => void; onProyectos: () => void; onSiguiente: () => void }

// undefined = todavía consultando; null = sin dato.
function useDirecto(o: Punto | null, d: Punto | null) {
  const [r, setR] = useState<string[] | null | undefined>(undefined)
  useEffect(() => {
    let vivo = true
    setR(undefined)
    if (o && d) directoEntre(o, d).then(x => { if (vivo) setR(x) })
    else setR(null)
    return () => { vivo = false }
  }, [o?.lat, o?.lon, d?.lat, d?.lon])
  return r
}

const recorridos = (r: string[] | null | undefined) => (r === undefined ? 'Consultando…' : r === null ? 'Sin dato' : r.length ? <Recorridos lista={r} /> : 'Sin recorrido directo')

export default function Comparar({ datos, ficha, seleccion, onCambio, onFicha, onProyectos, onSiguiente }: Props) {
  const [activo, setActivo] = useState(seleccion[0])
  const [entornoHoy, setEntornoHoy] = useState<Entorno | null>(null)
  useEffect(() => {
    let vivo = true
    setEntornoHoy(null)
    if (ficha.hogar) entornoDe(ficha.hogar, datos).then(e => { if (vivo) setEntornoHoy(e) })
    return () => { vivo = false }
  }, [ficha.hogar?.lat, ficha.hogar?.lon])

  const { hoy, opciones } = comparar(ficha, seleccion, datos, entornoHoy)
  const o = opciones.find(x => x.proyecto.id === activo) ?? opciones[0]
  const trabajo = ficha.integrantes.find(i => i.rol === 'trabajo' && i.destino) ?? ficha.integrantes.find(i => i.destino)
  const directoHoy = useDirecto(ficha.hogar, trabajo?.destino ?? null)
  const directoAlla = useDirecto(o?.proyecto.punto ?? null, trabajo?.destino ?? null)

  const [resumenes, setResumenes] = useState<Record<string, string>>({})
  const clave = o && entornoHoy ? `${o.proyecto.id}|${o.escenario.horasMes}|${o.escenario.costoMoverseMes}|${hoy.horasMes}|${hoy.costoMoverseMes}` : ''
  useEffect(() => {
    if (clave && !resumenes[clave]) pedirResumen(hoy, o.escenario).then(r => setResumenes(s => ({ ...s, [clave]: r.texto })))
  }, [clave])

  const faltan = faltantesMinimos(ficha)
  if (faltan.length) return <section className="tarjeta"><h2>Faltan datos</h2><p>Falta: {faltan.join(', ')}.</p><button type="button" className="principal" onClick={onFicha}>Completar mi ficha</button></section>
  if (!o) return <section className="tarjeta"><h2>Aún no eliges proyectos</h2><button type="button" className="principal" onClick={onProyectos}>Elegir proyectos</button></section>

  const t = titularAnual(o.diferencia)
  const barras = barrasResultado(hoy.horasMes, o.escenario.horasMes, o.supuesto ? o.supuesto.horasMes : undefined)
  const salud = (e: Escenario) => (e.entorno?.salud ? metros(e.entorno.salud.metros) : 'Sin dato')
  const colegios = (e: Escenario) => (e.entorno?.colegios1km ? `${e.entorno.colegios1km.total} · ${e.entorno.colegios1km.gratuitos} gratuitos` : 'Sin dato')
  const horas = (e: Escenario) => (e.horasMes === null ? 'Sin dato' : `${Math.round(e.horasMes)} h`)
  const plata = (n: number | null) => (n === null ? 'Sin dato' : pesos(n))
  const cifras: [string, (e: Escenario) => string][] = [
    ['Moverse al mes', e => plata(e.costoMoverseMes)], ['Horas al mes viajando', horas], ['Salud más cercana', salud], ['Colegios a 1 km', colegios],
  ]
  const faltaTodo = [...new Set([...hoy.faltan, ...o.escenario.faltan])]

  return (
    <>
      <h1>Comparar</h1>
      <div className="fila" role="group" aria-label="Proyecto que se compara">
        {opciones.map(x => <button key={x.proyecto.id} type="button" aria-pressed={x === o} onClick={() => setActivo(x.proyecto.id)}>{x.proyecto.nombre}</button>)}
        <button type="button" onClick={onProyectos}>Cambiar proyectos</button>
      </div>

      <div className="columnas">
        <div>
          <section className="titular">
            <small>Si tu familia viviera en {o.proyecto.nombre}, {o.proyecto.comuna}{etiquetaPrograma(o.proyecto) ? ` (${etiquetaPrograma(o.proyecto)}: no es oferta abierta)` : ''}</small>
            <div className="barras-resultado" role="img" aria-label={`Horas al mes viajando. ${barras.map(b => `${b.etiqueta}: ${b.valor}`).join('. ')}.`}>
              {barras.map(b => (
                <div key={b.etiqueta} className={`barra ${b.tono}`} aria-hidden="true">
                  <b>{b.etiqueta}</b><div><i style={{ width: `${b.pct ?? 0}%` }} /></div><span>{b.valor}</span>
                </div>
              ))}
            </div>
            {o.supuesto ? (
              <>
                <div className="resultado"><small>Si {o.supuesto.etiquetas.join(' y ')} sigue en su colegio</small><h2>{t.destacado} {t.resto}</h2></div>
                <div className="resultado"><small>Si se cambia a {o.supuesto.colegio}</small><h2>{titularAnual(o.supuesto.diferencia).destacado} {titularAnual(o.supuesto.diferencia).resto}</h2></div>
                <p>{notaSupuesto}</p>
              </>
            ) : (
              <>
                <h2>{t.destacado} {t.resto}</h2>
                <p>{t.detalle}</p>
              </>
            )}
          </section>
          {o.proyecto.programa === 'DS49' && <section className="tarjeta aviso" role="note"><p>{AVISO_DS49}</p></section>}
          <LineaDia filas={lineaDelDia(ficha, hoy, o.escenario)} personas={o.personas} />
        </div>
        <div className="ancha">
          <VistaBarrio proyecto={o.proyecto} datos={datos} hogar={ficha.hogar} />
          <div className="cifras">
            {cifras.map(([titulo, valor]) => <div key={titulo} className="cifra"><span>{titulo}</span><strong>{valor(o.escenario)}</strong><span>Hoy: {valor(hoy)}</span></div>)}
          </div>
        </div>
      </div>

      <section className="tarjeta">
        <h2>En simple</h2>
        <p aria-live="polite">{resumenes[clave] ?? o.plantilla}</p>
        <label className="campo">Arriendo o dividendo estimado en {o.proyecto.nombre}, al mes ($)
          <input type="number" min="0" inputMode="numeric" placeholder="no sé todavía" value={ficha.viviendaPorProyecto[o.proyecto.id] ?? ''}
            onChange={e => onCambio({ ...ficha, viviendaPorProyecto: { ...ficha.viviendaPorProyecto, [o.proyecto.id]: numeroOpcional(e.target.value) } })} />
        </label>
        {faltaTodo.length > 0 && <p className="nota">Sin dato todavía: {faltaTodo.join('; ')}.</p>}
      </section>

      <details className="tarjeta detalle">
        <summary>Ver cómo llegaría, la tabla y las fuentes</summary>
        <h2>Cómo llegaría {trabajo?.etiqueta}</h2>
        <div className="dato"><span>Recorrido directo desde hoy</span><span>{recorridos(directoHoy)}</span></div>
        <div className="dato"><span>Desde {o.proyecto.nombre}</span><span>{recorridos(directoAlla)}</span></div>
        <p className="nota">Pasan cerca de ambos puntos; confirma el sentido.</p>

        <h2>Lado a lado</h2>
        <div className="desplaza tabla-ancha">
          <table>
            <thead><tr><th scope="col"><span className="nota">Dato</span></th><th scope="col">Hoy</th>{opciones.map(x => <th key={x.proyecto.id} scope="col">{x.proyecto.nombre}</th>)}</tr></thead>
            <tbody>
              {filasComparacion(hoy, opciones).map(f => (
                <tr key={f.titulo}><th scope="row">{f.titulo}</th>{f.valores.map((v, n) => <td key={n} className={n > 0 && opciones[n - 1] === o ? 'actual' : undefined}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Teléfono: una tarjeta por proyecto, con «hoy» al lado de cada dato. */}
        <div className="tabla-movil">
          {opciones.map((x, k) => (
            <section key={x.proyecto.id} className="tarjeta" aria-label={x.proyecto.nombre}>
              <h3>{x.proyecto.nombre}</h3>
              <dl>
                {filasComparacion(hoy, opciones).map(f => (
                  <div key={f.titulo}><dt>{f.titulo}</dt><dd><span className="nota">Hoy</span> {f.valores[0]}</dd><dd><span className="nota">Allá</span> <b>{f.valores[k + 1]}</b></dd></div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <p className="nota">*No significa sin riesgo.{hoy.entorno?.fueraDeRed || o.escenario.entorno?.fueraDeRed ? ' Sin paradero Red a 800 m no estimamos costo ni horas en transporte; puede haber otro transporte.' : ''}</p>

        {datos.fuentes && (
          <>
            <h2>De dónde sale cada dato</h2>
            <ul className="nota">{Object.entries(datos.fuentes).map(([k, f]) => <li key={k}><a href={f.url} target="_blank" rel="noreferrer">{f.nombre}</a>, consultado el {f.consultado}</li>)}</ul>
          </>
        )}
      </details>
      <button type="button" className="principal ancho" onClick={onSiguiente}>Ver mi ficha para el Serviu →</button>
      <p className="nota">{notaTiempos(!!datos.red)}</p>
    </>
  )
}
