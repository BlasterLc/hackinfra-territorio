import { ConversationProvider, useConversation } from '@elevenlabs/react'
import { useEffect, useRef, useState } from 'react'
import { buscarLugaresApi, urlVoz } from '../../../lib/cliente'
import { agregarMensaje, contextoFicha, crearHerramientas, resumenFicha, type Mensaje } from '../../../lib/conversacion'
import type { Candidato } from '../../../lib/lugares'
import type { PropsEntrada } from '../../../lib/tipos'
import { faltantesMinimos } from '../../../lib/validar-ficha'
import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Consentir from '../datos/Consentir'
import Mapa from '../mapa/MapaLazy'

// El dictado de los datos del subsidio se ofrece aquí, donde se usa, y solo si ya aceptó usar esos datos.
type Props = PropsEntrada & { dictado: boolean; puedeDictar: boolean; onDictado: (si: boolean) => void; modo: 'voz' | 'chat'; onFormulario: () => void; consentido: boolean; onConsentir: () => void }

function Panel({ dictado, puedeDictar, onDictado, modo, ficha, onCambio, onConfirmar, onFormulario, consentido, onConsentir }: Props) {
  const actual = useRef(ficha)
  actual.current = ficha
  const dictadoRef = useRef(dictado)
  dictadoRef.current = dictado
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [candidatos, setCandidatos] = useState<Candidato[]>([])
  const [aviso, setAviso] = useState('')
  const [pidiendo, setPidiendo] = useState(false)
  const [texto, setTexto] = useState('')
  const fin = useRef<HTMLDivElement>(null)

  const [herramientas] = useState(() => crearHerramientas(() => actual.current,
    f => { actual.current = f; onCambio(f) }, t => buscarLugaresApi(t), setCandidatos, () => dictadoRef.current))

  const c = useConversation({
    clientTools: herramientas,
    onMessage: ({ message, source }) => setMensajes(l => agregarMensaje(l, { de: source === 'user' ? 'user' : 'ai', texto: message })),
    onConnect: () => setAviso(''),
    onError: () => setAviso('Se cortó la conversación. Puedes reintentar o seguir con el formulario: no se pierde lo anotado.'),
  })
  const conectado = c.status === 'connected'
  const ocupado = pidiendo || c.status === 'connecting'
  const { endSession, sendContextualUpdate } = c

  useEffect(() => () => { endSession() }, [])
  useEffect(() => {
    if (!conectado) return
    const x = contextoFicha(actual.current, dictadoRef.current)
    if (x) sendContextualUpdate(x)
  }, [conectado])
  useEffect(() => { fin.current?.scrollIntoView({ block: 'nearest' }) }, [mensajes])

  const empezar = async () => {
    setPidiendo(true); setAviso('')
    try {
      if (modo === 'voz') (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach(t => t.stop())
    } catch {
      setAviso('No pudimos usar el micrófono. Revisa el permiso del navegador o usa el chat o el formulario.')
      setPidiendo(false); return
    }
    const signedUrl = await urlVoz()
    if (!signedUrl) setAviso('El asistente no está disponible ahora. El formulario funciona igual.')
    else {
      setMensajes([]); setCandidatos([])
      c.startSession({ signedUrl, connectionType: 'websocket', ...(modo === 'chat' ? { textOnly: true, overrides: { conversation: { textOnly: true } } } : {}) })
    }
    setPidiendo(false)
  }

  const decir = (t: string) => { c.sendUserMessage(t); setMensajes(l => agregarMensaje(l, { de: 'user', texto: t })) }
  const puntos = [
    ...(ficha.hogar ? [{ id: 'hogar', punto: ficha.hogar, etiqueta: 'Casa' }] : []),
    ...ficha.integrantes.flatMap(i => (i.destino ? [{ id: i.id, punto: i.destino, etiqueta: `Destino de ${i.etiqueta}` }] : [])),
    ...candidatos.map((x, n) => ({ id: `candidato-${n}`, punto: x.punto, etiqueta: x.nombre })),
  ]
  const faltan = faltantesMinimos(ficha)

  return (
    <div className="columnas">
      <div className="ancha">
        <section className="tarjeta">
          <h2>{modo === 'voz' ? 'Cuéntanos hablando' : 'Cuéntanos chateando'}</h2>
          <p className="nota">{modo === 'voz' ? 'El audio pasa por ElevenLabs.' : 'Lo que escribes pasa por ElevenLabs.'} No digas RUT, nombres ni tu dirección.</p>
          {consentido && !conectado && puedeDictar && (
            <div className="dictar">
              <h3>¿Quieres dictar también los datos del subsidio?</h3>
              <ul>{CONSENTIMIENTOS.dictado.resumen.map(l => <li key={l}>{l}</li>)}</ul>
              <label className="casilla"><input type="checkbox" checked={dictado} onChange={e => onDictado(e.target.checked)} /> {CONSENTIMIENTOS.dictado.casilla}</label>
              <details>
                <summary>Qué datos y qué pasa con ellos</summary>
                {CONSENTIMIENTOS.dictado.detalle.map(l => <p key={l} className="nota">{l}</p>)}
              </details>
            </div>
          )}
          {!consentido ? (
            <>
              <Consentir titulo="Antes de empezar" texto={CONSENTIMIENTOS.voz} boton="Aceptar y continuar" onAceptar={onConsentir} />
              <button type="button" className="enlace" onClick={onFormulario}>Mejor uso el formulario</button>
            </>
          ) : conectado ? (
            <div className="fila">
              <span className="chip cumple" role="status">{modo === 'chat' ? 'Conectado' : c.isSpeaking ? 'Hablando…' : 'Te escucho'}</span>
              <button type="button" onClick={() => c.endSession()}>Terminar</button>
            </div>
          ) : (
            <button type="button" className="principal ancho" disabled={ocupado} onClick={empezar}>{ocupado ? 'Conectando…' : modo === 'voz' ? 'Empezar a hablar' : 'Empezar el chat'}</button>
          )}
          {aviso && <p role="alert">{aviso} <button type="button" onClick={onFormulario}>Ir al formulario</button></p>}
          {mensajes.length > 0 && (
            <div className="charla" aria-live="polite">
              {mensajes.map((m, n) => <p key={n} className={m.de}>{m.texto}</p>)}
              <div ref={fin} />
            </div>
          )}
          {candidatos.length > 0 && (
            <div className="candidatos">
              <b>Confirma el lugar</b>
              {candidatos.map((x, n) => <button key={n} type="button" disabled={!conectado} onClick={() => { decir(`Confirmo la opción «${x.nombre}».`); setCandidatos([]) }}>{x.nombre}</button>)}
            </div>
          )}
          {conectado && (
            <form className="fila" onSubmit={e => { e.preventDefault(); if (texto.trim()) { decir(texto.trim()); setTexto('') } }}>
              <input style={{ flex: '1 1 12rem' }} aria-label="Tu mensaje" placeholder="Escribe aquí" value={texto} onChange={e => setTexto(e.target.value)} />
              <button type="submit">Enviar</button>
            </form>
          )}
        </section>
      </div>
      <div className="angosta">
        <section className="tarjeta">
          <h2>Lo que vamos anotando</h2>
          <div>{resumenFicha(ficha).map(([t, v]) => <div key={t} className="dato"><span>{t}</span><span>{v}</span></div>)}</div>
          <p className="nota">Si algo quedó mal, corrígelo en el formulario.</p>
        </section>
        {puntos.length > 0 && <Mapa puntos={puntos} seleccion={candidatos.map((_, n) => `candidato-${n}`)} onElegir={() => {}} onClicMapa={() => {}} />}
        {faltan.length > 0 && <p role="status">Falta: {faltan.join(', ')}.</p>}
        <button type="button" className="principal ancho" disabled={faltan.length > 0} onClick={() => { c.endSession(); onConfirmar() }}>Confirmar y ver proyectos →</button>
      </div>
    </div>
  )
}

export default function Conversacion(props: Props) {
  return <ConversationProvider><Panel key={props.modo} {...props} /></ConversationProvider>
}
