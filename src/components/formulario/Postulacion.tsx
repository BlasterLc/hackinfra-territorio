import { CONSENTIMIENTOS } from '../../../lib/textos-datos'
import Consentir from '../datos/Consentir'
import type { Ficha, TipoSubsidio } from '../../../lib/tipos'
import { NOMBRE_SUBSIDIO } from '../../../lib/pasos'
import { numeroOpcional } from '../../../lib/validar-ficha'

type P = Ficha['postulacion']
type Props = { ficha: Ficha; onCambio: (f: Ficha) => void; consentido: boolean; onConsentir: () => void }

const SINO: [keyof P, string][] = [
  ['duenoVivienda', '¿Alguien del núcleo es dueño de una vivienda?'],
  ['subsidioAntes', '¿Han usado antes un subsidio para comprar o construir?'],
  ['cedulaVigente', '¿Tienen la cédula de identidad vigente?'],
  ['claveUnica', '¿Tienen ClaveÚnica? (no pedimos la clave)'],
  ['minvuConecta', '¿Están inscritos en Minvu Conecta?'],
]

// Todo es opcional y declarado: «No sé» deja el dato vacío, nunca cero.
export default function Postulacion({ ficha, onCambio, consentido, onConsentir }: Props) {
  const p = ficha.postulacion
  const poner = (parte: Partial<P>) => onCambio({ ...ficha, postulacion: { ...p, ...parte } })
  const numero = (k: 'tramoRSH' | 'ahorroUF' | 'ahorroAcreditadoUF', nombre: string) => (
    <label className="campo">{nombre}
      <input type="number" min="0" inputMode="decimal" placeholder="no sé todavía" value={p[k] ?? ''} onChange={e => poner({ [k]: numeroOpcional(e.target.value) })} />
    </label>
  )
  const sino = (k: keyof P, texto: string) => (
    <label key={k} className="campo">{texto}
      <select value={String(p[k] ?? null)} onChange={e => poner({ [k]: e.target.value === 'null' ? null : e.target.value === 'true' })}>
        <option value="null">No sé</option><option value="true">Sí</option><option value="false">No</option>
      </select>
    </label>
  )
  if (!consentido) return <Consentir titulo="Antes de «Para postular»: tus datos son tuyos" texto={CONSENTIMIENTOS.postulacion} boton="Aceptar y continuar" onAceptar={onConsentir} />
  return (
    <section className="tarjeta">
      <h2>Tres datos para empezar</h2>
      <p className="nota">Lo que declares no está verificado. Al Serviu solo viaja el estado de cada requisito, no estos valores.</p>
      {numero('tramoRSH', 'Tramo del Registro Social de Hogares (%)')}
      {numero('ahorroUF', 'Ahorro actual para la vivienda (UF)')}
      {sino('subsidioSinAplicar', '¿Tienen un subsidio sin aplicar?')}
      <details>
      <summary>Más datos que el Serviu comprueba (opcional)</summary>
      <label className="campo">Subsidio previo
        <select value={p.tipoSubsidio ?? ''} onChange={e => poner({ tipoSubsidio: (e.target.value || null) as TipoSubsidio | null })}>
          <option value="">No sé</option>
          {(Object.entries(NOMBRE_SUBSIDIO) as [TipoSubsidio, string][]).map(([id, n]) => <option key={id} value={id}>{n}</option>)}
        </select>
      </label>
      {numero('ahorroAcreditadoUF', 'Ahorro que acreditaron al obtener el subsidio (UF)')}
      {SINO.map(([k, texto]) => sino(k, texto))}
      </details>
    </section>
  )
}
