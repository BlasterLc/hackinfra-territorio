import { useState } from 'react'
import type { Vista } from '../../../lib/mapa'
import type { Proyecto } from '../../../lib/tipos'
import Mapa from '../mapa/MapaLazy'

export default function VistaBarrio({ proyecto: p }: { proyecto: Proyecto }) {
  const [vista, setVista] = useState<Vista>('3d')
  return (
    <section className="tarjeta">
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <h2>{p.nombre}, {p.comuna}</h2>
        <button type="button" onClick={() => setVista(vista === '3d' ? '2d' : '3d')}>Ver en {vista === '3d' ? '2D' : '3D'}</button>
      </div>
      <Mapa puntos={[{ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` }]} seleccion={[p.id]}
        onElegir={() => {}} onClicMapa={() => {}} vista={vista} centro={p.punto} pilarEn={p.punto} />
      <p className="nota">El pilar marca la ubicación; no muestra el edificio futuro. Los edificios vienen de OpenStreetMap y en algunas
        zonas hay pocos. Confirma disponibilidad con la inmobiliaria o el Serviu.</p>
    </section>
  )
}
