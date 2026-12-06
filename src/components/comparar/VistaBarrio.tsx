import { useState } from 'react'
import type { Vista } from '../../../lib/mapa'
import type { Proyecto } from '../../../lib/tipos'
import Mapa from '../mapa/Mapa'

// Primera parte de la pantalla Comparar: el barrio de cada proyecto elegido.
export default function VistaBarrio({ proyectos }: { proyectos: Proyecto[] }) {
  const [activo, setActivo] = useState(proyectos[0].id)
  const [vista, setVista] = useState<Vista>('3d')
  const p = proyectos.find(x => x.id === activo) ?? proyectos[0]

  return (
    <>
      <p>
        {proyectos.map(x => (
          <button key={x.id} type="button" aria-pressed={x.id === p.id} onClick={() => setActivo(x.id)}>{x.nombre}</button>
        ))}
      </p>
      <p>
        <strong>{p.nombre}</strong>, {p.comuna}{' '}
        <button type="button" onClick={() => setVista(vista === '3d' ? '2d' : '3d')}>Ver en {vista === '3d' ? '2D' : '3D'}</button>
      </p>
      <Mapa puntos={[{ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` }]} seleccion={[p.id]}
        onElegir={() => {}} onClicMapa={() => {}} vista={vista} centro={p.punto} pilarEn={p.punto} />
      <p><small>El pilar marca la ubicación del proyecto; no muestra el edificio futuro. Los edificios vienen de OpenStreetMap y en
        algunas zonas hay pocos. Confirma disponibilidad con la inmobiliaria o el Serviu.</small></p>
    </>
  )
}
