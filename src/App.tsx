import { useEffect, useState } from 'react'
import type { Proyecto } from '../lib/tipos'

export default function App() {
  const [proyectos, setProyectos] = useState<Proyecto[] | null>(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => {
    fetch('/data/proyectos.json')
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setProyectos)
      .catch(() => setFallo(true))
  }, [])

  return (
    <main>
      <h1>¿Dónde puedo vivir?</h1>
      <p>Compara tu vida hoy con la vida en cada proyecto de vivienda con subsidio.</p>
      <p role="status">
        {fallo ? 'No pudimos cargar los proyectos.' : proyectos ? `${proyectos.length} proyectos cargados.` : 'Cargando proyectos…'}
      </p>
      <small>Prototipo en construcción. Confirma disponibilidad con la inmobiliaria o el Serviu.</small>
    </main>
  )
}
