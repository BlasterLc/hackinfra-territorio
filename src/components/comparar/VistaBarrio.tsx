import { useState } from 'react'
import { cercanos, type Vista } from '../../../lib/mapa'
import type { Datos } from '../../../lib/comparar'
import type { Proyecto, Punto } from '../../../lib/tipos'
import Mapa from '../mapa/MapaLazy'

export default function VistaBarrio({ proyecto: p, datos, hogar }: { proyecto: Proyecto; datos: Pick<Datos, 'salud' | 'colegios'>; hogar?: Punto | null }) {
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
      <Mapa puntos={[...(vista === '2d' ? [{ id: p.id, punto: p.punto, etiqueta: `${p.nombre}, ${p.comuna}` }] : []), // En 3D el prisma con su rótulo ya marca el lugar.
        ...cerca.map(c => ({ id: c.id, punto: c.punto, etiqueta: c.etiqueta, detalle: c.detalle, tono: c.tipo }))]}
        seleccion={[p.id]} onElegir={() => {}} onClicMapa={() => {}} vista={vista} centro={p.punto} formas={[{ tipo: 'edificio', punto: p.punto, rotulo: `Aquí: ${p.nombre}` }, ...(hogar ? [{ tipo: 'casita' as const, punto: hogar, rotulo: 'Tu casa hoy' }] : [])]} />
      {servicios && (
        <p className="nota"><span className="leyenda salud" /> Salud (hasta 2 km) · <span className="leyenda colegio" /> Colegios (hasta 1 km). Distancias en línea recta, no el camino a pie. Fuente: Minsal y Mineduc. Toca un punto para ver su nombre.</p>
      )}
      <p className="nota">Forma esquemática: no es el edificio real ni su altura. Los edificios del mapa vienen de OpenStreetMap. Confirma disponibilidad con la inmobiliaria o el Serviu.</p>
    </section>
  )
}
