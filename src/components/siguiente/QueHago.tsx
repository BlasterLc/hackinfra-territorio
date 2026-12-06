import { useEffect, useState } from 'react'
import { qrSvg, resumenServiu, urlServiu } from '../../../lib/ficha-serviu'
import { AVISOS_INFORMATIVOS, marcaPrioridad, pasosSiguientes, valoresDeclarados } from '../../../lib/pasos'
import { AVISO_PRIORIDAD, evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Consentir from '../datos/Consentir'
import Requisitos from './Requisitos'

export default function QueHago({ ficha, seleccion, onFicha, qrConsentido, onConsentirQr }: { ficha: Ficha; seleccion: string[]; onFicha: () => void; qrConsentido: boolean; onConsentirQr: () => void }) {
  const url = urlServiu(location.origin, resumenServiu(ficha, seleccion))
  const [qr, setQr] = useState<string | null>(null)
  const [copiado, setCopiado] = useState('')
  useEffect(() => {
    if (!qrConsentido) return
    let vivo = true
    qrSvg(url).then(s => { if (vivo) setQr(s) }).catch(() => { if (vivo) setQr(null) })
    return () => { vivo = false }
  }, [url, qrConsentido])
  const prioridad = marcaPrioridad(ficha.postulacion.subsidioSinAplicar)

  return (
    <>
      <div><h1>Qué hago ahora</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      <div className="columnas">
        <div className="ancha">
          {prioridad && (
            <section className="tarjeta prioridad"><span className="chip marcado">{prioridad.titulo}</span><p>{prioridad.texto}</p>
              <a href={prioridad.url} target="_blank" rel="noreferrer">Ver la resolución</a></section>
          )}
          <section className="tarjeta">
            <h2>Tus siguientes pasos</h2>
            <div>
              {pasosSiguientes().map((p, n) => (
                <div key={p.titulo} className="requisito" style={{ justifyContent: 'flex-start' }}>
                  <span className="numero">{n + 1}</span>
                  <div><b>{p.titulo}</b><br /><span className="nota">{p.detalle} {p.url && <a href={p.url} target="_blank" rel="noreferrer">Abrir Minvu Conecta</a>}</span></div>
                </div>
              ))}
            </div>
          </section>
          <Requisitos lista={evaluarRequisitos(ficha)} />
          <button type="button" className="no-imprimir" onClick={onFicha}>Completar datos de postulación</button>
          <section className="tarjeta">
            <h2>Lo que declaraste, para llevar</h2>
            <p className="nota">Declarado por la familia, no verificado. Esta hoja se imprime con los valores; el código QR no los lleva.</p>
            <div>{valoresDeclarados(ficha).map(([t, v]) => <div key={t} className="dato"><span>{t}</span><span>{v}</span></div>)}</div>
          </section>
          <section className="tarjeta aviso"><h2>Antes de postular</h2><p>{AVISO_PRIORIDAD.texto}</p><a href={AVISO_PRIORIDAD.fuenteUrl} target="_blank" rel="noreferrer">Ver resolución en el Diario Oficial</a>
            <ul>{AVISOS_INFORMATIVOS.map(a => <li key={a.texto}>{a.texto} <a href={a.fuenteUrl} target="_blank" rel="noreferrer" className="nota">Fuente</a></li>)}</ul></section>
        </div>
        <div className="angosta">
          {!qrConsentido ? (
            <Consentir titulo="Tu ficha para el Serviu" texto={CONSENTIMIENTOS.qr} boton="Aceptar y generar el código" onAceptar={onConsentirQr} />
          ) : (
          <section className="tarjeta">
            <h2>Tu ficha para el Serviu</h2>
            {qr ? <div className="qr" role="img" aria-label="Código QR de tu ficha" dangerouslySetInnerHTML={{ __html: qr }} /> : <p role="status">Generando el código…</p>}
            <b style={{ textAlign: 'center' }}>Quien escanee este código verá este resumen.</b>
            <div className="dato"><span>Incluye</span><span>Requisitos, proyectos de interés y subsidio sin aplicar</span></div>
            <div className="dato"><span>No incluye</span><span>Ubicaciones, horarios ni gastos</span></div>
            <div className="fila no-imprimir">
              <button type="button" className="principal" onClick={() => window.print()}>Imprimir</button>
              <button type="button" onClick={() => navigator.clipboard.writeText(url).then(() => setCopiado('Enlace copiado'), () => setCopiado('No pudimos copiar'))}>Copiar enlace</button>
              <a href={url} target="_blank" rel="noreferrer">Ver lo que verá el Serviu</a>
            </div>
            <p role="status" className="nota">{copiado}</p>
          </section>
          )}
        </div>
      </div>
    </>
  )
}
