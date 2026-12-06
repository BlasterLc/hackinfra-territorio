import { useEffect, useState } from 'react'
import { AVISO_DS49 } from '../../../lib/formato'
import { qrSvg, resumenServiu, urlServiu } from '../../../lib/ficha-serviu'
import { AVISOS_INFORMATIVOS, agruparValores, marcaPrioridad, pasosSiguientes, valoresDeclarados } from '../../../lib/pasos'
import { AVISO_PRIORIDAD, evaluarRequisitos } from '../../../lib/requisitos'
import type { Ficha } from '../../../lib/tipos'
import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Consentir from '../datos/Consentir'
import Requisitos from './Requisitos'

export default function QueHago({ ficha, seleccion, ds49 = [], onSubsidio, onComparar, onMinvuConecta, qrConsentido, onConsentirQr }: { ficha: Ficha; seleccion: string[]; ds49?: string[]; onMinvuConecta?: () => void; onSubsidio: () => void; onComparar: () => void; qrConsentido: boolean; onConsentirQr: () => void }) {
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
  const { declarados, pendientes } = agruparValores(valoresDeclarados(ficha))

  return (
    <>
      <div><h1>Tu ficha</h1><p className="nota">Esto no es un veredicto: el Serviu confirma cada requisito.</p></div>
      <div className="columnas ficha-pantalla">
        <div className="ancha">
          {ds49.length > 0 && <section className="tarjeta aviso" role="note"><p>{AVISO_DS49}</p><p className="nota">Elegiste: {ds49.join(', ')}.</p></section>}
          {prioridad && (
            <section className="tarjeta prioridad f0"><span className="chip marcado">{prioridad.titulo}</span><p>{prioridad.texto}</p>
              <a href={prioridad.url} target="_blank" rel="noreferrer">Ver la resolución</a></section>
          )}
          <section className="tarjeta documento f1">
            <h2>Lo que declaraste, para llevar</h2>
            <p className="nota">Declarado por ti, sin verificar. El código QR no lleva estos valores.</p>
            <div>{declarados.map(([t, v]) => <div key={t} className="dato"><span>{t}</span><span>{v}</span></div>)}</div>
            {pendientes.length > 0 && (
              <div className="pendientes">
                <p><b>Aún no declaras:</b> {pendientes.join(', ')}.</p>
                <button type="button" className="no-imprimir" onClick={onSubsidio}>Completar estos datos</button>
              </div>
            )}
          </section>
          <section className="tarjeta f3">
            <h2>Tus siguientes pasos</h2>
            <div>
              {pasosSiguientes(ficha.postulacion.minvuConecta).map((p, n) => (
                <div key={p.titulo} className="requisito" style={{ justifyContent: 'flex-start' }}>
                  <span className="numero">{n + 1}</span>
                  <div>
                    <b>{p.titulo}</b>{p.hecho && <> <span className="chip cumple">Listo</span></>}<br />
                    <span className="nota">{p.detalle} {p.url && <a href={p.url} target="_blank" rel="noreferrer">Abrir Minvu Conecta</a>}</span>
                    {p.url && !p.hecho && onMinvuConecta && <><br /><button type="button" className="no-imprimir" onClick={onMinvuConecta}>Ya me inscribí</button></>}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <div className="f4">
            <Requisitos lista={evaluarRequisitos(ficha)} plegable />
            <button type="button" className="no-imprimir" onClick={onSubsidio}>Completar datos de postulación</button>
          </div>
          <section className="tarjeta aviso f5"><h2>Antes de postular</h2><p>{AVISO_PRIORIDAD.texto}</p><a href={AVISO_PRIORIDAD.fuenteUrl} target="_blank" rel="noreferrer">Ver resolución en el Diario Oficial</a>
            <details><summary>Otros avisos antes de postular</summary>
              <ul>{AVISOS_INFORMATIVOS.map(a => <li key={a.texto}>{a.texto} <a href={a.fuenteUrl} target="_blank" rel="noreferrer" className="nota">Fuente</a></li>)}</ul></details></section>
        </div>
        <div className="angosta">
          <div className="f2">
          {!qrConsentido ? (
            <Consentir titulo="Tu ficha para el Serviu" texto={CONSENTIMIENTOS.qr} boton="Aceptar y generar el código" onAceptar={onConsentirQr} />
          ) : (
          <section className="tarjeta">
            <h2>Tu ficha para el Serviu</h2>
            {qr ? <div className="qr" role="img" aria-label="Código QR de tu ficha" dangerouslySetInnerHTML={{ __html: qr }} /> : <p role="status">Generando el código…</p>}
            <b style={{ textAlign: 'center' }}>Quien escanee este código verá este resumen.</b>
            <p className="nota no-imprimir">Si cambias de proyectos, vuelve aquí para imprimirlo otra vez.</p>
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
          <section className="tarjeta no-imprimir f6">
            <button type="button" className="ancho" onClick={onComparar}>Volver a Comparar</button>
          </section>
        </div>
      </div>
    </>
  )
}
