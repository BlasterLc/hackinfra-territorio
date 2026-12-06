import 'maplibre-gl/dist/maplibre-gl.css'
import { Map as MapaLibre, type GeoJSONSource, Marker, NavigationControl, Popup, setWorkerUrl } from 'maplibre-gl'
import urlTrabajador from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { useEffect, useRef, useState } from 'react'
import { CENTRO_RM, ESTILO_MAPA, camara, formas as formasGeo, limites, type Forma, type Vista } from '../../../lib/mapa'
import { capaPuntos, type EstacionMetro, type LineaMetro } from '../../../lib/metro'
import type { Punto } from '../../../lib/tipos'

setWorkerUrl(urlTrabajador)

const TEXTOS_MAPA = {
  'Map.Title': 'Mapa',
  'Marker.Title': 'Marcador',
  'NavigationControl.ZoomIn': 'Acercar',
  'NavigationControl.ZoomOut': 'Alejar',
  'NavigationControl.ResetBearing': 'Restablecer el norte',
  'AttributionControl.ToggleAttribution': 'Mostrar la atribución del mapa',
  'AttributionControl.MapFeedback': 'Comentarios sobre el mapa',
}

// Capas de contexto que la familia enciende o apaga; se dibujan en el mapa (no como marcadores) porque son miles de puntos.
export type Capas = { metro?: { lineas: LineaMetro[]; estaciones: EstacionMetro[] }; colegios?: Punto[]; salud?: Punto[] }
type Clave = keyof Capas
const ROTULOS: Record<Clave, string> = { metro: 'Metro', colegios: 'Colegios', salud: 'Salud' }
const COLORES = { colegios: '#7a4fa0', salud: '#2f6f9f' }

type Props = {
  puntos: { id: string; punto: Punto; etiqueta: string; detalle?: string; tono?: 'mejora' | 'peor' | 'neutro' | 'salud' | 'colegio'; accion?: string }[]
  seleccion: string[]
  onElegir: (id: string) => void
  onClicMapa: (p: Punto) => void
  vista?: Vista
  centro?: Punto
  capas?: Capas
  formas?: (Forma & { rotulo: string })[] // Prismas esquemáticos (no el edificio real) con su rótulo.
}

export default function Mapa({ puntos, seleccion, onElegir, onClicMapa, vista = '2d', centro, formas, capas }: Props) {
  const caja = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaLibre | null>(null)
  const [fallo, setFallo] = useState(false)
  const [cargado, setCargado] = useState(false)
  const abierto = useRef<Popup | null>(null)
  const tiene = (k: Clave) => (k === 'metro' ? !!capas?.metro?.lineas.length : !!capas?.[k]?.length)
  const disponibles = (Object.keys(ROTULOS) as Clave[]).filter(tiene)
  // En el teléfono el mapa es chico: las capas parten cerradas y se abren con un botón.
  const [abiertas, setAbiertas] = useState(() => typeof matchMedia === 'function' && matchMedia('(min-width: 41rem)').matches)
  const [encendidas, setEncendidas] = useState<Record<Clave, boolean>>({ metro: true, colegios: false, salud: false })
  const acciones = useRef({ onElegir, onClicMapa })
  acciones.current = { onElegir, onClicMapa }

  useEffect(() => {
    try {
      const c = centro ?? CENTRO_RM
      const m = new MapaLibre({ container: caja.current!, style: ESTILO_MAPA, locale: TEXTOS_MAPA, center: [c.lon, c.lat], ...camara(vista, !!centro) })
      m.once('load', () => setCargado(true))
      // A zoom regional los marcadores se achican para que no se tapen entre sí.
      const alejar = () => caja.current?.parentElement?.toggleAttribute('data-lejos', m.getZoom() < 12)
      m.on('zoom', alejar); m.once('load', alejar)
      m.addControl(new NavigationControl({ visualizePitch: true }))
      m.on('click', e => acciones.current.onClicMapa({ lat: e.lngLat.lat, lon: e.lngLat.lng }))
      mapa.current = m
      return () => { m.remove(); mapa.current = null }
    } catch {
      setFallo(true)
    }
  }, [])

  useEffect(() => {
    const c = centro ?? CENTRO_RM
    mapa.current?.flyTo({ center: [c.lon, c.lat], ...camara(vista, !!centro) })
  }, [vista, centro?.lat, centro?.lon])

  // Las capas se crean una vez, apagadas salvo el Metro; después solo se muestran u ocultan.
  useEffect(() => {
    const m = mapa.current
    if (!m || !cargado || !capas) return
    const antes = 'formas' // las formas 3D van encima si existen
    const bajo = m.getLayer(antes) ? antes : undefined
    const visible = (k: Clave) => (encendidas[k] ? 'visible' : 'none')
    if (capas.metro?.lineas.length && !m.getSource('metro-lineas')) {
      m.addSource('metro-lineas', { type: 'geojson', data: { type: 'FeatureCollection', features: capas.metro.lineas.map(l => ({ type: 'Feature', properties: { color: l.color, id: l.id }, geometry: { type: 'MultiLineString', coordinates: l.segmentos } })) } })
      m.addSource('metro-estaciones', { type: 'geojson', data: capaPuntos(capas.metro.estaciones.map(e => ({ lat: e.lat, lon: e.lon, color: e.color, linea: e.linea }))) })
      m.addLayer({ id: 'metro-lineas-borde', type: 'line', source: 'metro-lineas', layout: { visibility: visible('metro'), 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-opacity': 0.85, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 4, 14, 10] } }, bajo)
      m.addLayer({ id: 'metro-lineas', type: 'line', source: 'metro-lineas', layout: { visibility: visible('metro'), 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 2, 11, 4, 14, 6], 'line-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.55, 12, 1] } }, bajo)
      m.addLayer({ id: 'metro-estaciones', type: 'circle', source: 'metro-estaciones', minzoom: 11, layout: { visibility: visible('metro') }, paint: { 'circle-color': '#fff', 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 2.5, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 3, 15, 6] } }, bajo)
    }
    for (const k of ['colegios', 'salud'] as const) {
      const lista = capas[k]
      if (!lista?.length || m.getSource(k)) continue
      m.addSource(k, { type: 'geojson', data: capaPuntos(lista) })
      m.addLayer({ id: k, type: 'circle', source: k, minzoom: 13, layout: { visibility: visible(k) }, paint: { 'circle-color': COLORES[k], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.5, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 13, 2, 16, 4], 'circle-opacity': 0.6 } }, bajo)
    }
  }, [cargado, capas])

  useEffect(() => {
    const m = mapa.current
    if (!m || !cargado) return
    const poner = (id: string, k: Clave) => { if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', encendidas[k] ? 'visible' : 'none') }
    poner('metro-lineas-borde', 'metro'); poner('metro-lineas', 'metro'); poner('metro-estaciones', 'metro'); poner('colegios', 'colegios'); poner('salud', 'salud')
  }, [cargado, encendidas])

  const clave = JSON.stringify(formas ?? [])
  useEffect(() => {
    const m = mapa.current
    if (!m || !cargado || !formas?.length) return
    const datos = formasGeo(formas)
    const fuente = m.getSource('formas') as GeoJSONSource | undefined
    if (fuente) { fuente.setData(datos); return }
    m.addSource('formas', { type: 'geojson', data: datos })
    m.addLayer({ id: 'formas', type: 'fill-extrusion', source: 'formas',
      paint: { 'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-base': ['get', 'base'], 'fill-extrusion-height': ['get', 'alto'], 'fill-extrusion-opacity': 0.92 } })
  }, [cargado, clave])

  useEffect(() => {
    const m = mapa.current
    if (!m || !formas?.length) return
    const rotulos = formas.map(f => {
      const el = document.createElement('div')
      el.className = 'rotulo-3d'
      el.textContent = f.rotulo
      return new Marker({ element: el, anchor: 'bottom', offset: [0, f.tipo === 'edificio' ? -34 : -14] }).setLngLat([f.punto.lon, f.punto.lat]).addTo(m)
    })
    return () => rotulos.forEach(x => x.remove())
  }, [clave])

  useEffect(() => {
    const m = mapa.current
    if (!m) return
    const marcas = puntos.map(({ id, punto, etiqueta, detalle, tono, accion }) => {
      const boton = document.createElement('button')
      boton.type = 'button'
      boton.tabIndex = -1 // La lista de proyectos cubre la selección con teclado; 80 marcadores serían 80 paradas.
      boton.className = seleccion.includes(id) ? 'marca elegida' : `marca ${tono ?? 'neutro'}`
      boton.title = etiqueta
      boton.setAttribute('aria-label', detalle ? `${etiqueta}. ${detalle}` : etiqueta)
      const marca = new Marker({ element: boton }).setLngLat([punto.lon, punto.lat]).addTo(m)
      boton.addEventListener('click', e => {
        e.stopPropagation()
        abierto.current?.remove()
        const caja = document.createElement('div')
        caja.className = 'popup-proyecto'
        const titulo = document.createElement('strong'); titulo.textContent = etiqueta
        caja.append(titulo)
        if (detalle) { const texto = document.createElement('p'); texto.textContent = detalle; caja.append(texto) }
        const popup = new Popup({ offset: 16, closeButton: true, maxWidth: '16rem' }).setDOMContent(caja).setLngLat([punto.lon, punto.lat])
        if (accion) {
          const hacer = document.createElement('button'); hacer.type = 'button'; hacer.textContent = accion
          hacer.addEventListener('click', () => { acciones.current.onElegir(id); popup.remove() })
          caja.append(hacer)
        }
        // Escape cierra el cuadro y devuelve el foco al círculo que lo abrió.
        const tecla = (ev: KeyboardEvent) => { if (ev.key === 'Escape') { popup.remove(); boton.focus() } }
        document.addEventListener('keydown', tecla)
        popup.on('close', () => { document.removeEventListener('keydown', tecla); if (abierto.current === popup) abierto.current = null })
        abierto.current = popup
        popup.addTo(m)
      })
      return marca
    })
    return () => { marcas.forEach(x => x.remove()); abierto.current?.remove() }
  }, [puntos, seleccion])

  // En 2D, sin un centro pedido, se encuadran los puntos que ya existen al abrir el mapa.
  // No se repite al agregar puntos: moverlo mientras la familia marca lugares desorienta.
  useEffect(() => {
    const caben = puntos.length > 1 ? limites(puntos.map(p => p.punto)) : null
    if (vista === '2d' && !centro && caben) mapa.current?.fitBounds(caben, { padding: 60, maxZoom: 13, duration: 0 })
  }, [])

  // En la vista de toda la región los marcadores tapan el Metro: este botón acerca a Santiago centro.
  const verMetro = () => {
    setEncendidas(c => ({ ...c, metro: true }))
    mapa.current?.flyTo({ center: [-70.65, -33.45], zoom: 12, duration: 700 })
  }

  // Después de moverse o acercarse, un toque devuelve el encuadre original.
  const recentrar = () => {
    const m = mapa.current
    if (!m) return
    const caben = !centro && puntos.length > 1 ? limites(puntos.map(p => p.punto)) : null
    if (vista === '2d' && caben) m.fitBounds(caben, { padding: 60, maxZoom: 13, duration: 600 })
    else { const c = centro ?? CENTRO_RM; m.flyTo({ center: [c.lon, c.lat], ...camara(vista, !!centro) }) }
  }

  if (fallo) return <p role="alert">No pudimos mostrar el mapa en este equipo. La lista sigue funcionando.</p>
  return (
    <div className="mapa-caja">
      <div ref={caja} className="mapa" />
      <button type="button" className="recentrar" onClick={recentrar}>Volver a encuadrar</button>
      {disponibles.length > 0 && (
        <div className="capas-caja">
          <button type="button" className="capas-boton" aria-expanded={abiertas} aria-controls="lista-capas" onClick={() => setAbiertas(a => !a)}>
            Capas <span aria-hidden="true">{abiertas ? '▴' : '▾'}</span>
          </button>
          {capas?.metro?.lineas.length ? (
            <button type="button" className="ver-metro" onClick={verMetro}>Ver el Metro</button>
          ) : null}
          {abiertas && (
            <fieldset className="capas" id="lista-capas">
              <legend>Mostrar en el mapa</legend>
              {disponibles.map(k => (
                <label key={k}>
                  <input type="checkbox" checked={encendidas[k]} onChange={e => setEncendidas(c => ({ ...c, [k]: e.target.checked }))} />
                  <span className={`punto-capa ${k}`} aria-hidden="true" />{ROTULOS[k]}
                </label>
              ))}
              {encendidas.colegios || encendidas.salud ? <small>Colegios y salud aparecen al acercarte.</small> : null}
            </fieldset>
          )}
        </div>
      )}
    </div>
  )
}
