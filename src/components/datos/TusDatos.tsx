import type { Consentimiento, Cual } from '../../../lib/consentimiento'
import { TUS_DATOS } from '../../../lib/textos-datos'
import { Logo } from '../comun/Cabecera'

const NOMBRES: Record<Cual, string> = { postulacion: 'Datos de postulación en este dispositivo', qr: 'Enlace y código QR para el Serviu', voz: 'Voz y chat con ElevenLabs', dictado: 'Dictar datos de postulación por voz o chat' }

export default function TusDatos({ consentimiento, onRetirar, onBorrar }: { consentimiento: Consentimiento; onRetirar: (c: Cual) => void; onBorrar: () => void }) {
  const dados = (Object.keys(NOMBRES) as Cual[]).filter(c => consentimiento[c])
  return (
    <footer className="no-imprimir">
      <div className="pie-interior">
      <details>
        <summary>Tus datos</summary>
        {TUS_DATOS.map(s => <div key={s.titulo}><h2>{s.titulo}</h2><ul>{s.puntos.map(p => <li key={p}>{p}</li>)}</ul></div>)}
        <h2>Tus consentimientos</h2>
        {dados.length === 0 ? <p>No has aceptado ninguno.</p> : (
          <ul>{dados.map(c => (
            <li key={c}>{NOMBRES[c]}, aceptado el {new Date(consentimiento[c]!).toLocaleDateString('es-CL')}{' '}
              <button type="button" onClick={() => onRetirar(c)}>Retirar</button></li>
          ))}</ul>
        )}
        <button type="button" onClick={onBorrar}>Borrar mis datos</button>
      </details>
      <div className="pie-franja">
        <Logo claro />
        <p>Prototipo hecho para Hack Infra Futuro.</p>
        <p>No es una herramienta oficial del Minvu ni del Serviu. No dice si calificas ni si hay cupo: el Serviu confirma cada requisito.</p>
        <p>Datos de Minvu, Minsal, Mineduc y Red Movilidad. Mapa de OpenStreetMap.</p>
      </div>
      </div>
    </footer>
  )
}
