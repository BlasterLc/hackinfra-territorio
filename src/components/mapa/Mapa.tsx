import 'maplibre-gl/dist/maplibre-gl.css'
import { Map as MapaLibre, type GeoJSONSource, Marker, NavigationControl, Popup, setWorkerUrl } from 'maplibre-gl'
import urlTrabajador from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { useEffect, useRef, useState } from 'react'
import { CENTRO_RM, ESTILO_MAPA, camara, limites, pilar, type Vista } from '../../../lib/mapa'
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
  puntos: { id: string; punto: Punto; etiqueta: string; detalle?: string; tono?: 'mejora' | 'peor' | 'neutro' | 'salud' | 'colegio' }[]
  seleccion: string[]
  onElegir: (id: string) => void
  onClicMapa: (p: Punto) => void
  vista?: Vista
  centro?: Punto
  pilarEn?: Punto
  conPopup?: boolean // Al tocar un punto se abre un cuadro con el detalle y el botón para elegir, en vez de elegir en silencio.
}

export default function Mapa({ puntos, seleccion, onElegir, onClicMapa, vista = '2d', centro, pilarEn, conPopup = false }: Props) {
  const caja = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaLibre | null>(null)
  const [fallo, setFallo] = useState(false)
  const [cargado, setCargado] = useState(false)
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

  useEffect(() => {
    const m = mapa.current
    if (!m || !cargado || !pilarEn) return
    const fuente = m.getSource('pilar') as GeoJSONSource | undefined
    if (fuente) { fuente.setData(pilar(pilarEn)); return }
    m.addSource('pilar', { type: 'geojson', data: pilar(pilarEn) })
    m.addLayer({ id: 'pilar', type: 'fill-extrusion', source: 'pilar',
      paint: { 'fill-extrusion-color': '#0f1b2d', 'fill-extrusion-height': 90, 'fill-extrusion-opacity': 0.85 } })
  }, [cargado, pilarEn?.lat, pilarEn?.lon])

  useEffect(() => {
    const m = mapa.current
    if (!m) return
    const marcas = puntos.map(({ id, punto, etiqueta, detalle, tono }) => {
      const boton = document.createElement('button')
      boton.type = 'button'
      boton.tabIndex = -1 // La lista de proyectos cubre la selección con teclado; 80 marcadores serían 80 paradas.
      boton.className = seleccion.includes(id) ? 'marca elegida' : `marca ${tono ?? 'neutro'}`
      boton.title = etiqueta
      boton.setAttribute('aria-label', etiqueta)
      const marca = new Marker({ element: boton }).setLngLat([punto.lon, punto.lat]).addTo(m)
      boton.addEventListener('click', e => {
        e.stopPropagation()
        if (!conPopup) { acciones.current.onElegir(id); return }
        const caja = document.createElement('div')
        caja.className = 'popup-proyecto'
        const titulo = document.createElement('strong'); titulo.textContent = etiqueta
        const texto = document.createElement('p'); texto.textContent = detalle ?? ''
        const elegir = document.createElement('button'); elegir.type = 'button'
        elegir.textContent = seleccion.includes(id) ? 'Quitar de mi comparación' : 'Elegir este proyecto'
        const popup = new Popup({ offset: 16, closeButton: true, maxWidth: '16rem' }).setDOMContent(caja).setLngLat([punto.lon, punto.lat])
        elegir.addEventListener('click', () => { acciones.current.onElegir(id); popup.remove() })
        caja.append(titulo, texto, elegir)
        popup.addTo(m)
      })
      return marca
    })
    return () => marcas.forEach(x => x.remove())
  }, [puntos, seleccion, conPopup])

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
