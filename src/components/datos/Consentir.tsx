import { useState } from 'react'
import type { Consentir as Texto } from '../../../lib/textos-datos'

// Primera capa visible, detalle plegado, casilla sin marcar. Sin aceptar no se sigue.
export default function Consentir({ titulo, texto, boton, onAceptar }: { titulo: string; texto: Texto; boton: string; onAceptar: () => void }) {
  const [marcada, setMarcada] = useState(false)
  return (
    <section className="tarjeta consentir" aria-label={titulo}>
      <h2>{titulo}</h2>
      <ul>{texto.resumen.slice(0, 2).map(l => <li key={l}>{l}</li>)}</ul>
      <details>
        <summary>Ver el resto y el detalle</summary>
        <ul>{texto.resumen.slice(2).map(l => <li key={l}>{l}</li>)}</ul>
        {texto.detalle.map(l => <p key={l} className="nota">{l}</p>)}
      </details>
      <label className="casilla"><input type="checkbox" checked={marcada} onChange={e => setMarcada(e.target.checked)} /> {texto.casilla}</label>
      <button type="button" className="principal" disabled={!marcada} onClick={onAceptar}>{boton}</button>
      {!marcada && <p className="nota">Marca la casilla para continuar.</p>}
    </section>
  )
}
