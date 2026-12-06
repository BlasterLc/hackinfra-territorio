import { aMinutos, rangoDelDia, type FilaDia, type Viaje } from '../../../lib/dia'

const reloj = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:00`

export default function LineaDia({ filas }: { filas: FilaDia[] }) {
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

  return (
    <section className="tarjeta">
      <h2>Un día, hoy y allá</h2>
      {filas.map(f => (
        <div key={f.id} className="dia">
          <b>{f.etiqueta}</b>
          {via('Hoy', f.hoy, false)}
          {via('Allá', f.alla, true)}
        </div>
      ))}
      <div className="escala" aria-hidden="true">{[0, 1, 2, 3, 4].map(n => <span key={n}>{reloj(desde + ((hasta - desde) * n) / 4)}</span>)}</div>
    </section>
  )
}
