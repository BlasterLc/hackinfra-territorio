import 'maplibre-gl/dist/maplibre-gl.css'
import { Map as MapaLibre, type GeoJSONSource, Marker, NavigationControl, Popup, setWorkerUrl } from 'maplibre-gl'
import urlTrabajador from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { useEffect, useRef, useState } from 'react'
import { CENTRO_RM, ESTILO_MAPA, camara, formas as formasGeo, limites, type Forma, type Vista } from '../../../lib/mapa'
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

type Props = {
  puntos: { id: string; punto: Punto; etiqueta: string; detalle?: string; tono?: 'mejora' | 'peor' | 'neutro' | 'salud' | 'colegio'; accion?: string }[]
  seleccion: string[]
  onElegir: (id: string) => void
  onClicMapa: (p: Punto) => void
  vista?: Vista
  centro?: Punto
  formas?: (Forma & { rotulo: string })[] // Prismas esquemáticos (no el edificio real) con su rótulo.
}

export default function Mapa({ puntos, seleccion, onElegir, onClicMapa, vista = '2d', centro, formas }: Props) {
  const caja = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaLibre | null>(null)
  const [fallo, setFallo] = useState(false)
  const [cargado, setCargado] = useState(false)
  const abierto = useRef<Popup | null>(null)
  const acciones = useRef({ onElegir, onClicMapa })
  acciones.current = { onElegir, onClicMapa }

  useEffect(() => {
    try {
      const c = centro ?? CENTRO_RM
      const m = new MapaLibre({ container: caja.current!, style: ESTILO_MAPA, locale: TEXTOS_MAPA, center: [c.lon, c.lat], ...camara(vista, !!centro) })
      m.once('load', () => setCargado(true))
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
    </div>
  )
}
