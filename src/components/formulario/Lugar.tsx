import { useState } from 'react'
import { buscarLugaresApi } from '../../../lib/cliente'
import type { Candidato } from '../../../lib/lugares'
import type { Punto } from '../../../lib/tipos'

type Props = { titulo: string; actual: string | null; marcando: boolean; onMarcar: () => void; onElegir: (nombre: string, punto: Punto) => void }

// Buscar propone; la familia confirma tocando un candidato o marcando en el mapa.
export default function Lugar({ titulo, actual, marcando, onMarcar, onElegir }: Props) {
  const [texto, setTexto] = useState('')
  const [candidatos, setCandidatos] = useState<Candidato[] | null>(null)
  const [buscando, setBuscando] = useState(false)

  const buscar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!texto.trim() || buscando) return
    setBuscando(true)
    setCandidatos(await buscarLugaresApi(texto))
    setBuscando(false)
  }

  return (
    <div className="lugar">
      <b>{titulo}</b>
      <span className={actual ? 'chip cumple' : 'chip'}>{actual ? `✓ ${actual}` : 'Sin marcar'}</span>
      <form onSubmit={buscar} className="fila">
        <input aria-label={`${titulo}: lugar de referencia`} placeholder="Ej.: metro Pajaritos" value={texto}
          onChange={e => { setTexto(e.target.value); setCandidatos(null) }} />
        <button type="submit" disabled={buscando}>{buscando ? 'Buscando…' : 'Buscar'}</button>
        <button type="button" aria-pressed={marcando} onClick={onMarcar}>Tocar el mapa</button>
      </form>
      <div role="status" className="candidatos">
        {candidatos?.length === 0 && <p className="nota">No lo encontramos entre estaciones y paraderos. Prueba otra referencia o toca el mapa.</p>}
        {candidatos?.map(c => (
          <button key={`${c.nombre}${c.punto.lat}`} type="button" onClick={() => { onElegir(c.nombre, c.punto); setCandidatos(null); setTexto('') }}>{c.nombre}</button>
        ))}
      </div>
    </div>
  )
}
