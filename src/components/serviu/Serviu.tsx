import { decodificar } from '../../../lib/ficha-serviu'
import { contrasteVentanilla } from '../../../lib/contraste'
import { marcaPrioridad } from '../../../lib/pasos'
import { NOMBRE_PROGRAMA } from '../../../lib/programas'
import { CATALOGO_REQUISITOS } from '../../../lib/requisitos'
import type { Datos } from '../../../lib/comparar'
import { Logo } from '../comun/Cabecera'
import Requisitos from '../siguiente/Requisitos'

const ESTADO_PROGRAMA = { cumple: 'Cumple según lo declarado', no_cumple: 'No cumple', falta_dato: 'Falta dato', revisar: 'Por revisar' } as const

// Solo muestra lo que viaja en el enlace. Los textos salen del código, nunca del enlace.
export default function Serviu({ fragmento, datos }: { fragmento: string; datos: Datos | null }) {
  const r = decodificar(fragmento.replace(/^#d=/, ''))
  // El texto de cada requisito se toma del catálogo; del enlace solo se usa el estado.
  const lista = (r?.requisitos ?? []).flatMap(x => { const base = CATALOGO_REQUISITOS[x.id]; return base ? [{ id: x.id, ...base, estado: x.estado }] : [] })
  const prioridad = marcaPrioridad(r?.subsidioSinAplicar ?? null)
  const c = contrasteVentanilla(lista)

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
            {r.programas.length > 0 && (
              <section className="tarjeta" aria-labelledby="progs-t">
                <h2 id="progs-t">Programas según lo declarado</h2>
                <div>
                  {r.programas.map(x => <div key={x.id} className="dato"><span>{NOMBRE_PROGRAMA[x.id]}</span><span className={`chip ${x.estado}`}>{ESTADO_PROGRAMA[x.estado]}</span></div>)}
                </div>
                <p className="nota">Estado según lo que declaró la familia, sin valores. Se confirma en la ventanilla.</p>
              </section>
            )}
            <section className="tarjeta contraste" aria-labelledby="contraste-t">
              <h2 id="contraste-t">Qué cambia en la ventanilla, en este caso</h2>
              <div className="contraste-cols">
                <div>
                  <h3>Sin ficha</h3>
                  <p>Hay que preguntar los {c.total} requisitos uno por uno y la familia puede volver sin lo que falta.</p>
                </div>
                <div>
                  <h3>Con esta ficha</h3>
                  <p>{c.declarados} de {c.total} ya vienen declarados: {c.cumple} cumplen, {c.porRevisar} por revisar y {c.noCumple} no cumplen.</p>
                  {c.porAclarar.length > 0
                    ? <><p>Queda por aclarar:</p><ul>{c.porAclarar.map(x => <li key={x}>{x}</li>)}</ul></>
                    : <p>No queda ningún requisito sin responder.</p>}
                </div>
              </div>
              <p className="nota">Es lo declarado por la familia en este caso: no está verificado y no mide cuántas consultas recibe hoy el Serviu.</p>
            </section>
            <Requisitos lista={lista} />
          </>
        )}
      </main>
    </>
  )
}
