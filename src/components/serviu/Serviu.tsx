import { decodificar } from '../../../lib/ficha-serviu'
import { marcaPrioridad } from '../../../lib/pasos'
import { evaluarRequisitos } from '../../../lib/requisitos'
import { FICHA_VACIA } from '../../../lib/ejemplo'
import type { Datos } from '../../../lib/comparar'
import { Logo } from '../comun/Cabecera'
import Requisitos from '../siguiente/Requisitos'

// Solo muestra lo que viaja en el enlace. Los textos salen del código, nunca del enlace.
export default function Serviu({ fragmento, datos }: { fragmento: string; datos: Datos | null }) {
  const r = decodificar(fragmento.replace(/^#d=/, ''))
  // El texto de cada requisito se toma de la lista fija; del enlace solo se usa el estado.
  const textos = new Map(evaluarRequisitos(FICHA_VACIA).map(x => [x.id, x]))
  const lista = (r?.requisitos ?? []).flatMap(x => { const base = textos.get(x.id); return base ? [{ ...base, estado: x.estado }] : [] })
  const prioridad = marcaPrioridad(r?.subsidioSinAplicar ?? null)

  return (
    <>
      <header className="cabecera"><div><Logo /></div></header>
      <main style={{ maxWidth: '40rem' }}>
        {!r ? (
          <section className="tarjeta"><h2>Este enlace no es válido</h2><p>No se puede leer la ficha. Pide a la familia que genere el código de nuevo.</p></section>
        ) : (
          <>
            <div><h1>Ficha de una familia</h1><p className="nota">Declarada por la familia. No está verificada.</p></div>
            {prioridad && (
              <section className="tarjeta prioridad"><span className="chip marcado">{prioridad.titulo}</span><p>{prioridad.texto}</p>
                <a href={prioridad.url} target="_blank" rel="noreferrer">Ver la resolución</a></section>
            )}
            <section className="tarjeta">
              <h2>Proyectos de interés</h2>
              <div>
                {r.proyectos.length === 0 && <p>No indicó proyectos.</p>}
                {r.proyectos.map(id => {
                  const p = datos?.proyectos.find(x => x.id === id)
                  return <div key={id} className="dato"><span>{p ? p.nombre : datos ? 'Proyecto no reconocido' : 'Cargando…'}</span><span>{p?.comuna}</span></div>
                })}
                <div className="dato"><span>Subsidio sin aplicar</span><span>{r.subsidioSinAplicar === null ? 'No sabe' : r.subsidioSinAplicar ? 'Sí' : 'No'}</span></div>
              </div>
            </section>
            <Requisitos lista={lista} />
          </>
        )}
      </main>
    </>
  )
}
