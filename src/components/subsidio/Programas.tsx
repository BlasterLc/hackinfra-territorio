import { hayDatosDeclarados, evaluarRequisitos } from '../../../lib/requisitos'
import { evaluarProgramas, type ResultadoPrograma } from '../../../lib/programas'
import type { Ficha, Requisito } from '../../../lib/tipos'
import Requisitos from '../siguiente/Requisitos'

const ESTADO: Record<Requisito['estado'], string> = { cumple: 'Cumple según lo declarado', no_cumple: 'No cumple', falta_dato: 'Falta dato', revisar: 'Por revisar' }

function Tarjeta({ r, ficha, onSeguir }: { r: ResultadoPrograma; ficha: Ficha; onSeguir: () => void }) {
  return (
    <article className="tarjeta programa" aria-label={r.nombre}>
      <div className="programa-cabecera"><h3>{r.nombre}</h3><span className={`chip ${r.estado}`}>{ESTADO[r.estado]}</span></div>
      <p>{r.motivo}</p>
      {r.id === 'ds19' && r.estado !== 'no_cumple' && (
        <button type="button" className="principal" onClick={onSeguir}>Ver cómo sería tu vida en un proyecto DS19 →</button>
      )}
      {r.camino === 'enlace' && r.estado !== 'no_cumple' && (
        <p className="nota">Aún no tenemos proyectos de este programa en el mapa. <a href={r.enlaceUrl} target="_blank" rel="noreferrer">Ver la oferta o la ficha oficial</a></p>
      )}
      {r.id === 'ds19' && <Requisitos lista={evaluarRequisitos(ficha)} plegable />}
      <a className="nota" href={r.fuenteUrl} target="_blank" rel="noreferrer">Ver la fuente de este programa</a>
    </article>
  )
}

// «¿A qué programa postulo?»: un resultado por programa. No es un veredicto: el Serviu confirma.
export default function Programas({ ficha, onSeguir }: { ficha: Ficha; onSeguir: () => void }) {
  if (!hayDatosDeclarados(ficha.postulacion)) return <p className="nota">Aquí verás a qué programas podrías postular a medida que respondas.</p>
  return (
    <section aria-labelledby="programas-t" className="programas">
      <h2 id="programas-t">¿A qué programa postulo?</h2>
      <p className="nota">Según lo que declaraste. No está verificado: el Serviu confirma cada requisito. Los topes de ingreso del DS1 cambian en cada llamado.</p>
      {evaluarProgramas(ficha).map(r => <Tarjeta key={r.id} r={r} ficha={ficha} onSeguir={onSeguir} />)}
    </section>
  )
}
