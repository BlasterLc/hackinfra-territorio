import { URL_MINVU_CONECTA } from '../../../lib/pasos'
import { useState } from 'react'
import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Consentir from '../datos/Consentir'
import type { Ficha, TipoSubsidio } from '../../../lib/tipos'
import { NOMBRE_SUBSIDIO } from '../../../lib/pasos'
import { filtrarUF, TRAMOS_RSH, ufATexto, ufDeTexto } from '../../../lib/validar-ficha'

type P = Ficha['postulacion']
type Props = { ficha: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void }

const SINO: [keyof P, string][] = [
  ['duenoVivienda', '¿Alguien del núcleo es dueño de una vivienda?'],
  ['subsidioAntes', '¿Han usado antes un subsidio para comprar o construir?'],
  ['cedulaVigente', '¿Tienen la cédula de identidad vigente?'],
  ['claveUnica', '¿Tienen ClaveÚnica? (no pedimos la clave)'],
  ['cuentaAhorro12m', '¿Su cuenta de ahorro para la vivienda tiene 12 meses o más?'],
  ['minvuConecta', '¿Están inscritos en Minvu Conecta?'],
]

function CampoUF({ nombre, valor, onValor }: { nombre: string; valor: number | null | undefined; onValor: (n: number | null) => void }) {
  const [texto, setTexto] = useState(ufATexto(valor))
  const [punto, setPunto] = useState(false)
  return (
    <label className="campo">{nombre}
      <input type="text" inputMode="decimal" placeholder="no sé todavía, ej. 12,5" value={texto}
        onChange={e => { const r = filtrarUF(e.target.value, texto); setTexto(r.texto); setPunto(v => r.punto || (v && r.texto !== "")); onValor(ufDeTexto(r.texto)) }} />
      {punto && <span className="nota" role="status">Los decimales van con coma (12,5): cambiamos el punto por una coma.</span>}
    </label>
  )
}

// Número entero: vacío o inválido es «no sé», nunca 0.
function CampoEntero({ nombre, valor, max, ayuda, onValor }: { nombre: string; valor: number | null | undefined; max: number; ayuda?: string; onValor: (n: number | null) => void }) {
  return (
    <label className="campo">{nombre}
      <input type="text" inputMode="numeric" placeholder="no sé todavía" value={valor == null ? '' : String(valor)}
        onChange={e => { const t = e.target.value.replace(/\D/g, '').slice(0, 9); const n = t ? Number(t) : null; onValor(n !== null && n <= max ? n : n === null ? null : max) }} />
      {ayuda && <span className="nota">{ayuda}</span>}
    </label>
  )
}

// Se piden todas las preguntas para dejar la ficha lo más completa posible; «No sé» deja el dato vacío, nunca cero.
export default function Postulacion({ ficha, onCambio, consentido, onConsentir }: Props) {
  const p = ficha.postulacion
  const poner = (parte: Partial<P>) => onCambio({ ...ficha, postulacion: { ...p, ...parte } })
  const sino = (k: keyof P, texto: string) => (
    <label key={k} className="campo">{texto}
      <select value={String(p[k] ?? null)} onChange={e => poner({ [k]: e.target.value === 'null' ? null : e.target.value === 'true' })}>
        <option value="null">No sé</option><option value="true">Sí</option><option value="false">No</option>
      </select>
      {k === 'minvuConecta' && <span className="nota">No es una postulación. <a href={URL_MINVU_CONECTA} target="_blank" rel="noreferrer">Abrir Minvu Conecta</a></span>}
    </label>
  )
  if (!consentido) return <Consentir titulo="Antes de «Para postular»: tus datos son tuyos" texto={CONSENTIMIENTOS.postulacion} boton="Aceptar y continuar" onAceptar={onConsentir} />
  return (
    <section className="tarjeta">
      <h2>Datos para tu ficha</h2>
      <p className="nota">Lo que declares no está verificado. Al Serviu solo viaja el estado de cada requisito, no estos valores. Si no sabes un dato, deja «No sé».</p>
      <label className="campo">Tramo del Registro Social de Hogares
        <select value={p.tramoRSH ?? ''} onChange={e => poner({ tramoRSH: e.target.value ? Number(e.target.value) : null })}>
          <option value="">No sé</option>
          {TRAMOS_RSH.map(t => <option key={t.valor} value={t.valor}>{t.texto}</option>)}
        </select>
      </label>
      <CampoUF nombre="Ahorro actual para la vivienda (UF)" valor={p.ahorroUF} onValor={n => poner({ ahorroUF: n })} />
      <CampoEntero nombre="Edad de quien postula" valor={p.edad} max={120} onValor={n => poner({ edad: n })} />
      {p.tramoRSH === 100 && (
        <>
          <CampoEntero nombre="Ingreso mensual del grupo familiar (pesos)" valor={p.ingresoMensualCLP} max={999_999_999} ayuda="Solo se pide con RSH sobre 90%: el tramo 3 del DS1 pone un tope de ingreso." onValor={n => poner({ ingresoMensualCLP: n })} />
          <CampoEntero nombre="Personas del núcleo familiar" valor={p.personasNucleo} max={30} onValor={n => poner({ personasNucleo: n })} />
        </>
      )}
      {sino('subsidioSinAplicar', '¿Tienen un subsidio sin aplicar?')}
      <label className="campo">Subsidio previo
        <select value={p.tipoSubsidio ?? ''} onChange={e => poner({ tipoSubsidio: (e.target.value || null) as TipoSubsidio | null })}>
          <option value="">No sé</option>
          {(Object.entries(NOMBRE_SUBSIDIO) as [TipoSubsidio, string][]).map(([id, n]) => <option key={id} value={id}>{n}</option>)}
        </select>
      </label>
      <CampoUF nombre="Ahorro que acreditaron al obtener el subsidio (UF)" valor={p.ahorroAcreditadoUF} onValor={n => poner({ ahorroAcreditadoUF: n })} />
      {SINO.map(([k, texto]) => sino(k, texto))}
    </section>
  )
}
