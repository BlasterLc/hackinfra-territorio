import Recorridos from './Recorridos'
import type { Persona } from '../../../lib/comparar'
import { aMinutos, rangoDelDia, resumirDia, type FilaDia, type Viaje } from '../../../lib/dia'

const reloj = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:00`

export default function LineaDia({ filas, personas = [] }: { filas: FilaDia[]; personas?: Persona[] }) {
  const { desde, hasta } = rangoDelDia(filas)
  const pos = (hora: string) => ((aMinutos(hora) - desde) / (hasta - desde)) * 100
  const tramo = (a: string, b: string) => <span style={{ left: `${pos(a)}%`, width: `${Math.max(0, pos(b) - pos(a))}%` }} />
  const via = (titulo: string, v: Viaje | null, alla: boolean) => (
    <>
      <div className="via">
        <span>{titulo}</span>
        <div className={alla ? 'riel alla' : 'riel'} aria-hidden="true">{v && <>{tramo(v.sale, v.entra)}{tramo(v.termina, v.llega)}</>}</div>
      </div>
      <p className="pie-via">{v ? `Sale ${v.sale}, vuelve ${v.llega} · ${v.minutos} min ${v.aPie ? 'a pie' : 'por viaje'}${v.tramos ? ` · ${v.tramos.join(' → ')}` : ''}` : 'Sin dato'}</p>
    </>
  )

  const cifra = (v: Viaje | null) => (v ? <b>{v.minutos} min</b> : <b>Sin dato</b>)
  const detalleViaje = (v: Viaje | null) => (v ? <>{v.aPie ? 'a pie' : 'por viaje'}{v.tramos && <> · <Recorridos lista={v.tramos} flechas /></>}</> : null)

  return (
    <section className="tarjeta">
      <h2>Un día, hoy y allá</h2>
      {filas.map(f => {
        const r = resumirDia(f)
        const p = personas.find(x => x.id === f.id)
        const anual = (h: number) => `${Math.abs(h)} horas al año ${h > 0 ? 'más' : 'menos'}`
        return (
          <div key={f.id} className="dia">
            <h3>{f.etiqueta} <span className="nota">{f.rol === 'trabajo' ? 'trabaja' : 'estudia'}</span></h3>
            <div className="cifras-dia">
              <div><small>Hoy</small>{cifra(f.hoy)}<span>{detalleViaje(f.hoy)}</span></div>
              <div className="alla"><small>Allá</small>{cifra(f.alla)}<span>{detalleViaje(f.alla)}</span></div>
            </div>
            <p className={r.diferencia && r.diferencia > 0 ? 'resumen-dia mejora' : r.diferencia && r.diferencia < 0 ? 'resumen-dia peor' : 'resumen-dia'}><b>{r.frase}</b> Tiempo de ida; la vuelta se supone igual.</p>
            {p && p.horasAnio !== null && <p className="nota">En el año: {anual(p.horasAnio)} viajando.{p.supuesto && <> Si se cambia a {p.supuesto.colegio} (supuesto): {anual(p.supuesto.horasAnio)}.</>}</p>}
            {r.sale && <ul className="horas-dia"><li>{r.sale}</li><li>{r.vuelve}</li></ul>}
            <details>
              <summary>Ver el día en una barra</summary>
              {via('Hoy', f.hoy, false)}
              {via('Allá', f.alla, true)}
              <div className="escala" aria-hidden="true">{[0, 1, 2, 3, 4].map(n => <span key={n}>{reloj(desde + ((hasta - desde) * n) / 4)}</span>)}</div>
            </details>
          </div>
        )
      })}
    </section>
  )
}
