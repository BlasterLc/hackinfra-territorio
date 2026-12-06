import { useEffect, useState } from 'react'
import { buscarLugaresApi } from '../../../lib/cliente'
import type { Candidato } from '../../../lib/lugares'
import type { Punto } from '../../../lib/tipos'

type Props = { titulo: string; actual: string | null; marcando: boolean; onMarcar: () => void; onElegir: (nombre: string, punto: Punto) => void }

// Buscar propone; la familia confirma tocando un candidato o marcando en el mapa. El lugar elegido queda escrito en el campo.
export default function Lugar({ titulo, actual, marcando, onMarcar, onElegir }: Props) {
  const [texto, setTexto] = useState(actual ?? '')
  const [candidatos, setCandidatos] = useState<Candidato[] | null>(null)
  const [buscando, setBuscando] = useState(false)
  useEffect(() => { setTexto(actual ?? '') }, [actual])

  const buscar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!texto.trim() || buscando) return
    setBuscando(true)
    setCandidatos(await buscarLugaresApi(texto))
    setBuscando(false)
  }

  return (
    <div className="lugar">
      <label htmlFor={`lugar-${titulo}`}><b>{titulo}</b></label>
      <form onSubmit={buscar} className="fila">
        <input id={`lugar-${titulo}`} placeholder="Ej.: Av. Santa Rosa, La Granja, o metro Pajaritos" value={texto}
          onChange={e => { setTexto(e.target.value); setCandidatos(null) }} />
        <button type="submit" disabled={buscando}>{buscando ? 'Buscando…' : 'Buscar'}</button>
        <button type="button" aria-pressed={marcando} onClick={onMarcar}>Tocar el mapa</button>
      </form>
      <p className="nota" role="status">{actual ? `✓ Marcado: ${actual}` : 'Aún sin marcar.'}</p>
      <div role="status" className="candidatos">
        {candidatos?.length === 0 && <p className="nota">No lo encontramos. Prueba con la calle y la comuna, una estación o un paradero cercano, o toca el mapa.</p>}
        {candidatos?.map(c => (
          <button key={`${c.nombre}${c.punto.lat}`} type="button" onClick={() => { onElegir(c.nombre, c.punto); setCandidatos(null); setTexto(c.nombre) }}>{c.nombre}</button>
        ))}
      </div>
    </div>
  )
}
