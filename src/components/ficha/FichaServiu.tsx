import { useEffect, useState } from 'react'
import { qrSvg, resumenServiu, urlServiu } from '../../../lib/ficha-serviu'
import { A_COMPROBAR, DOCUMENTOS, ETIQUETA_ESTADO, evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'

type Props = { ficha: Ficha; seleccion: string[]; onAtras: () => void; onSiguiente: () => void }

export default function FichaServiu({ ficha, seleccion, onAtras, onSiguiente }: Props) {
  const url = urlServiu(window.location.origin, resumenServiu(ficha, seleccion))
  const [qr, setQr] = useState<string | null>(null)
  useEffect(() => { let vivo = true; qrSvg(url).then(s => { if (vivo) setQr(s) }); return () => { vivo = false } }, [url])
  const requisitos = evaluarRequisitos(ficha)

  return (
    <section>
      <h2>Tu ficha para el Serviu</h2>
      <p>Llévala a la oficina para partir la conversación en lo que ya está claro y en lo que falta. Es declarada, no verificada, y no trae tu nombre, RUT, dirección ni gastos.</p>

      <h3>Lo que declaraste</h3>
      <ul className="requisitos">
        {requisitos.map(r => <li key={r.id} className={`requisito ${r.estado}`}><strong>{ETIQUETA_ESTADO[r.estado]}.</strong> {r.texto}</li>)}
      </ul>

      <h3>Lleva contigo</h3>
      <ul>{DOCUMENTOS.map(d => <li key={d.texto}>{d.texto} <a href={d.fuenteUrl} target="_blank" rel="noreferrer">Fuente</a></li>)}</ul>

      <h3>Lo que el Serviu va a comprobar</h3>
      <ul>{A_COMPROBAR.map(d => <li key={d.texto}>{d.texto} <a href={d.fuenteUrl} target="_blank" rel="noreferrer">Fuente</a></li>)}</ul>

      <div className="qr">
        {qr ? <div role="img" aria-label="Código QR de tu ficha" dangerouslySetInnerHTML={{ __html: qr }} /> : <p role="status">Preparando el código…</p>}
        <p><a href={url}>Abrir la vista que ve el Serviu</a></p>
      </div>

      <p className="no-imprimir">
        <button type="button" onClick={onAtras}>Volver a mi subsidio</button>
        <button type="button" onClick={() => window.print()}>Imprimir la ficha</button>
        <button type="button" onClick={onSiguiente}>Ahora, ver cómo cambiaría mi vida</button>
      </p>
    </section>
  )
}
