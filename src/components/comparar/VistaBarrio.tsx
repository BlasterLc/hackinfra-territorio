import { useState } from 'react'
import { cercanos, type Vista } from '../../../lib/mapa'
import type { Datos } from '../../../lib/comparar'
import type { Proyecto } from '../../../lib/tipos'
import Mapa from '../mapa/MapaLazy'

export default function VistaBarrio({ proyecto: p, datos }: { proyecto: Proyecto; datos: Pick<Datos, 'salud' | 'colegios'> }) {
  const [vista, setVista] = useState<Vista>('3d')
  const [servicios, setServicios] = useState(false)
  const cerca = servicios ? cercanos(p.punto, datos) : []
  return (
    <section className="tarjeta">
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <h2>{p.nombre}, {p.comuna}</h2>
        <button type="button" onClick={() => setVista(vista === '3d' ? '2d' : '3d')}>Ver en {vista === '3d' ? '2D' : '3D'}</button>
      </div>
      <label className="casilla"><input type="checkbox" checked={servicios} onChange={e => setServicios(e.target.checked)} /> Mostrar salud y colegios cerca</label>
      <Mapa puntos={[{ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` },
        ...cerca.map(c => ({ id: c.id, punto: c.punto, etiqueta: `${c.etiqueta}. ${c.detalle}`, tono: c.tipo }))]}
        seleccion={[p.id]} onElegir={() => {}} onClicMapa={() => {}} vista={vista} centro={p.punto} pilarEn={p.punto} />
      {servicios && (
        <p className="nota"><span className="leyenda salud" /> Salud (hasta 2 km) · <span className="leyenda colegio" /> Colegios (hasta 1 km). Distancias en línea recta, no el camino a pie. Fuente: Minsal y Mineduc. Pasa el cursor sobre un punto para ver su nombre.</p>
      )}
      <p className="nota">El pilar marca la ubicación; no muestra el edificio futuro. Los edificios vienen de OpenStreetMap y en algunas
        zonas hay pocos. Confirma disponibilidad con la inmobiliaria o el Serviu.</p>
    </section>
  )
}
