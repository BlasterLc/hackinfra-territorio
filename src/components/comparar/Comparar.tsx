import { useEffect, useState } from 'react'
import { directoEntre, entornoDe, pedirResumen } from '../../../lib/cliente'
import { comparar, type Datos } from '../../../lib/comparar'
import { CONFIG } from '../../../lib/config'
import { lineaDelDia } from '../../../lib/dia'
import { AVISO_DS49, notaForma, notaServicios, notaSupuesto, notaTiempos, pesos, titularAnual } from '../../../lib/formato'
import { filasComparacion } from '../../../lib/tabla'
import type { Entorno, Ficha, Punto } from '../../../lib/tipos'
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

  const faltan = faltantesMinimos(ficha)
  if (faltan.length) return <section className="tarjeta"><h2>Faltan datos</h2><p>Falta: {faltan.join(', ')}.</p><button type="button" className="principal" onClick={onFicha}>Completar mi ficha</button></section>
  if (!o) return <section className="tarjeta"><h2>Aún no eliges proyectos</h2><button type="button" className="principal" onClick={onProyectos}>Elegir proyectos</button></section>

  const t = titularAnual(o.diferencia)
  const [resumenes, setResumenes] = useState<Record<string, string>>({})
  const clave = o && entornoHoy ? `${o.proyecto.id}|${o.escenario.horasMes}|${o.escenario.costoMoverseMes}|${hoy.horasMes}|${hoy.costoMoverseMes}` : ''
  useEffect(() => {
    if (clave && !resumenes[clave]) pedirResumen(hoy, o.escenario).then(r => setResumenes(x => ({ ...x, [clave]: r.texto })))
  }, [clave])

  const tono = o.diferencia && o.diferencia.horas < 0 ? 'gana' : o.diferencia && o.diferencia.horas > 0 ? 'pierde' : undefined
  const cambio = o.supuesto ? titularAnual(o.supuesto.diferencia) : null
  const alAnio = (h: number | null) => (h === null ? null : Math.round((h / CONFIG.SEMANAS_MES) * CONFIG.SEMANAS_ANIO))
  const anioHoy = alAnio(hoy.horasMes)
  const anioAlla = alAnio(o.escenario.horasMes)
  const quien = o.supuesto ? o.supuesto.etiquetas.join(' y ') : ''
  const total = (e: typeof hoy) => (e.viviendaMes !== null && e.costoMoverseMes !== null && e.totalMes !== null ? pesos(e.totalMes) : null)
  const totalHoy = total(hoy)
  const totalAlla = total(o.escenario)
  const plata = (n: number | null) => (n === null ? 'Sin dato' : pesos(n))
  const faltaTodo = [...new Set([...hoy.faltan, ...o.escenario.faltan])]

  return (
    <>
      <h1>Comparar dónde vivir</h1>
      <div className="fila" role="group" aria-label="Proyecto que se compara">
        {opciones.map(x => <button key={x.proyecto.id} type="button" aria-pressed={x === o} onClick={() => setActivo(x.proyecto.id)}>{x.proyecto.nombre}</button>)}
        <button type="button" className="enlace" onClick={onProyectos}>Cambiar proyectos</button>
      </div>

      <div className="columnas">
        <div>
          <section className="titular">
            <small>Si tu familia viviera en {o.proyecto.nombre}, {o.proyecto.comuna}</small>
            <h2 className={tono}>{t.destacado} {t.resto}{tono ? ' que hoy' : ''}</h2>
            {anioHoy !== null && anioAlla !== null && <p>Toda tu familia, ida y vuelta: hoy {anioHoy} h al año y allá {anioAlla} h. Estimado.</p>}
            {o.supuesto && cambio && <p className="nota">Si {quien} se cambia a otro colegio: <b>{cambio.destacado} {cambio.resto}</b> (no sabemos si hay matrícula).</p>}
          </section>
          <p className="en-simple" aria-live="polite"><b>En simple: </b>{resumenes[clave] ?? o.plantilla}</p>
          {o.proyecto.programa === 'DS49' && <section className="tarjeta aviso" role="note"><p>{AVISO_DS49}</p></section>}
          <LineaDia filas={lineaDelDia(ficha, hoy, o.escenario)} />
        </div>
        <div className="ancha">
          <VistaBarrio proyecto={o.proyecto} datos={datos} hogar={ficha.hogar} />
          <label className="campo">Arriendo o dividendo al mes ($)
            <input type="number" min="0" inputMode="numeric" placeholder="no sé todavía" value={ficha.viviendaPorProyecto[o.proyecto.id] ?? ''}
              onChange={e => onCambio({ ...ficha, viviendaPorProyecto: { ...ficha.viviendaPorProyecto, [o.proyecto.id]: numeroOpcional(e.target.value) } })} />
          </label>
          <div className="cifras">
            <div className="cifra"><span>Moverse al mes</span><strong>{plata(o.escenario.costoMoverseMes)}</strong><span>Hoy: {plata(hoy.costoMoverseMes)}</span></div>
            {totalHoy && totalAlla && <div className="cifra"><span>Total al mes</span><strong>{totalAlla}</strong><span>Hoy: {totalHoy}</span></div>}
          </div>
          {faltaTodo.length > 0 && <p className="nota">Sin dato todavía: {faltaTodo.join('; ')}.</p>}
        </div>
      </div>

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

        <h2>Cómo se calcula</h2>
        <ul className="nota">
          <li>{notaTiempos(!!datos.red)}</li>
          {o.supuesto && <li>{notaSupuesto}</li>}
          <li>{notaForma}</li>
          <li>{notaServicios}</li>
        </ul>

        {datos.fuentes && (
          <>
            <h2>De dónde sale cada dato</h2>
            <ul className="nota">{Object.entries(datos.fuentes).map(([k, f]) => <li key={k}><a href={f.url} target="_blank" rel="noreferrer">{f.nombre}</a>, consultado el {f.consultado}</li>)}</ul>
          </>
        )}
      </details>
      <div className="barra-cta"><button type="button" className="principal ancho" onClick={onSiguiente}>Ver mi ficha para el Serviu →</button></div>
    </>
  )
}
