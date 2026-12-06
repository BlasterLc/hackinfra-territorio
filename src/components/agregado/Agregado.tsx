import { useEffect, useState } from 'react'
import { titularAgregado, type Agregado as Datos, type FilaProyecto } from '../../../lib/agregado'

const horas = (h: number) => `${h < 0 ? 'menos' : 'más'} ${Math.abs(Math.round(h))} h al año`

function Filas({ lista, max }: { lista: FilaProyecto[]; max: number }) {
  return (
    <ol className="agr-lista">
      {lista.map(p => (
        <li key={p.id}>
          <div><b>{p.nombre}</b>, {p.comuna}</div>
          <div className="agr-valor">{horas(p.medianaHoras)} · en {p.pctAhorra} % de las combinaciones baja el viaje</div>
          <div className="agr-barra" aria-hidden="true"><span className={p.medianaHoras < 0 ? 'gana' : 'pierde'} style={{ width: `${Math.min(100, (Math.abs(p.medianaHoras) / max) * 100)}%` }} /></div>
        </li>
      ))}
    </ol>
  )
}

// Pantalla aparte: no es un paso del flujo. Resume una simulación, no mide personas reales.
export default function Agregado({ onVolver }: { onVolver: () => void }) {
  const [d, setD] = useState<Datos | null>(null)
  const [fallo, setFallo] = useState(false)
  useEffect(() => { fetch('/data/agregado.json').then(r => (r.ok ? r.json() : Promise.reject())).then(setD, () => setFallo(true)) }, [])
  if (fallo) return <p role="alert">No pudimos cargar la simulación. Recarga la página.</p>
  if (!d) return <p role="status">Cargando simulación…</p>
  const max = Math.max(...d.proyectos.map(p => Math.abs(p.medianaHoras)))
  return (
    <>
      <div><h1>Dónde un subsidio ahorra más tiempo</h1><p className="nota">Simulación con familias ficticias. No son personas reales.</p></div>
      <section className="tarjeta"><p className="titular-agr">{titularAgregado(d.global, d.proyectos)}</p></section>
      <section className="tarjeta">
        <h2>Los que más ahorran</h2>
        <p className="nota">Mediana de horas al año frente a vivir hoy en cada comuna.</p>
        <Filas lista={d.proyectos.slice(0, 8)} max={max} />
      </section>
      <section className="tarjeta">
        <h2>Los que más suben el viaje</h2>
        <Filas lista={[...d.proyectos].slice(-5).reverse()} max={max} />
      </section>
      <section className="tarjeta aviso" role="note">
        <h2>Cómo leer esto</h2>
        <ul>
          <li>Dos familias tipo: un adulto que trabaja en Santiago centro y otro en Providencia, cinco días a la semana y en transporte público.</li>
          <li>Cada familia «vive hoy» en el punto medio de los proyectos de {d.origenes} comunas (aproximación, no una dirección) y se compara con cada proyecto de otra comuna.</li>
          <li>{d.sinDato} de {d.proyectos.length + d.sinDato} proyectos no aparecen: les falta información de transporte (sin dato).</li>
          <li>No hay estudiantes en la simulación: el cambio de colegio no entra.</li>
          <li>Esto no mide cuántas familias existen en cada comuna, ni cupos, ni qué proyecto está abierto a postular.</li>
          <li>No mide el efecto en el Serviu ni en los municipios: solo dónde el tiempo de viaje baja o sube.</li>
          <li>Generado el {d.generado} con los mismos cálculos de «Comparar».</li>
        </ul>
      </section>
      <button type="button" onClick={onVolver}>Volver</button>
    </>
  )
}
