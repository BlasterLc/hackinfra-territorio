import { useRef, useState } from 'react'
import { faltantesMinimos, nuevoIntegrante, numeroOpcional } from '../../../lib/validar-ficha'
import type { Integrante, PropsEntrada, Punto } from '../../../lib/tipos'
import { FICHA_VACIA } from '../../../lib/ejemplo'
import Mapa from '../mapa/Mapa'
import Lugar from './Lugar'

function Monto({ nombre, valor, onValor }: { nombre: string; valor: number | null; onValor: (n: number | null) => void }) {
  return (
    <label className="campo">
      {nombre}
      <input type="number" min="0" inputMode="numeric" placeholder="no sé todavía" value={valor ?? ''}
        onChange={e => onValor(numeroOpcional(e.target.value))} />
    </label>
  )
}

export default function Formulario({ ficha, onCambio, onConfirmar }: PropsEntrada) {
  const [marcando, setMarcando] = useState<string>('hogar')
  const faltan = faltantesMinimos(ficha)
  const mapaRef = useRef<HTMLDivElement>(null)
  // En pantallas angostas el mapa queda más abajo: se lleva a la vista.
  const tocar = (quien: string) => { setMarcando(quien); mapaRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }
  const cambiar = (id: string, parte: Partial<Integrante>) =>
    onCambio({ ...ficha, integrantes: ficha.integrantes.map(i => (i.id === id ? { ...i, ...parte } : i)) })
  const poner = (quien: string, nombre: string, p: Punto) => {
    if (quien === 'hogar') onCambio({ ...ficha, hogar: p, hogarNombre: nombre })
    else cambiar(quien, { destino: p, destinoNombre: nombre })
  }
  const puntos = [
    ...(ficha.hogar ? [{ id: 'hogar', punto: ficha.hogar, etiqueta: 'Casa' }] : []),
    ...ficha.integrantes.flatMap(i => (i.destino ? [{ id: i.id, punto: i.destino, etiqueta: `Destino de ${i.etiqueta}` }] : [])),
  ]
  const nombreMarcando = marcando === 'hogar' ? 'su casa' : `el destino de ${ficha.integrantes.find(i => i.id === marcando)?.etiqueta ?? ''}`
  const conAuto = ficha.integrantes.some(i => i.medio === 'auto')

  return (
    <div className="columnas">
      <div className="ancha">
        <section className="tarjeta">
          <Lugar titulo="¿Dónde viven hoy?" actual={ficha.hogarNombre} marcando={marcando === 'hogar'}
            onMarcar={() => tocar('hogar')} onElegir={(n, p) => { setMarcando('hogar'); poner('hogar', n, p) }} />
          <p className="nota">Basta una estación, paradero o esquina cercana. No pedimos tu dirección.</p>
        </section>

        {ficha.integrantes.map(i => (
          <section key={i.id} className="tarjeta" aria-label={i.etiqueta}>
            <div className="fila" style={{ justifyContent: 'space-between' }}>
              <h2>{i.etiqueta} <span className="nota">{i.rol === 'trabajo' ? 'trabaja' : 'estudia'}</span></h2>
              <button type="button" onClick={() => { setMarcando('hogar'); onCambio({ ...ficha, integrantes: ficha.integrantes.filter(x => x.id !== i.id) }) }}>Quitar</button>
            </div>
            <Lugar titulo={i.rol === 'trabajo' ? 'Dónde trabaja' : 'Dónde estudia'} actual={i.destinoNombre} marcando={marcando === i.id}
              onMarcar={() => tocar(i.id)} onElegir={(n, p) => { setMarcando(i.id); poner(i.id, n, p) }} />
            <div className="campos">
              <label>Entra<input type="time" required value={i.horaEntrada} onChange={e => cambiar(i.id, { horaEntrada: e.target.value })} /></label>
              <label>Sale<input type="time" required value={i.horaSalida} onChange={e => cambiar(i.id, { horaSalida: e.target.value })} /></label>
              <label>Días por semana<input type="number" min="1" max="7" value={i.diasSemana}
                onChange={e => cambiar(i.id, { diasSemana: Math.min(7, Math.max(1, Number(e.target.value) || 1)) })} /></label>
            </div>
            <div className="fila" role="group" aria-label={`Cómo va ${i.etiqueta}`}>
              {(['transporte', 'auto'] as const).map(m => (
                <button key={m} type="button" aria-pressed={i.medio === m} onClick={() => cambiar(i.id, { medio: m })}>{m === 'auto' ? 'Auto' : 'Transporte público'}</button>
              ))}
            </div>
            {i.rol === 'estudio' && (
              <label className="fila"><input type="checkbox" checked={i.puedeCambiarColegio}
                onChange={e => cambiar(i.id, { puedeCambiarColegio: e.target.checked })} /> Podría cambiarse a un colegio cercano</label>
            )}
          </section>
        ))}

        <div className="fila">
          {(['trabajo', 'estudio'] as const).map(rol => (
            <button key={rol} type="button" onClick={() => {
              const nuevo = nuevoIntegrante(ficha.integrantes, rol)
              onCambio({ ...ficha, integrantes: [...ficha.integrantes, nuevo] })
              setMarcando(nuevo.id)
            }}>{rol === 'trabajo' ? '+ Agregar quien trabaja' : '+ Agregar quien estudia'}</button>
          ))}
        </div>

        <details className="tarjeta">
          <summary>Gastos (opcional)</summary>
          <Monto nombre="Arriendo o dividendo hoy, al mes ($)" valor={ficha.gastos.viviendaActual}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, viviendaActual: n } })} />
          <Monto nombre="Otros gastos del hogar, al mes ($)" valor={ficha.gastos.otros}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, otros: n } })} />
          {conAuto && <Monto nombre="Rendimiento del auto (km por litro)" valor={ficha.gastos.rendimientoKmL}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, rendimientoKmL: n || null } })} />}
        </details>

        <details className="tarjeta">
          <summary>Para postular (opcional)</summary>
          <Monto nombre="Tramo del Registro Social de Hogares (%)" valor={ficha.postulacion.tramoRSH}
            onValor={n => onCambio({ ...ficha, postulacion: { ...ficha.postulacion, tramoRSH: n } })} />
          <Monto nombre="Ahorro para la vivienda (UF)" valor={ficha.postulacion.ahorroUF}
            onValor={n => onCambio({ ...ficha, postulacion: { ...ficha.postulacion, ahorroUF: n } })} />
          <label className="campo">¿Tienen un subsidio sin aplicar?
            <select value={String(ficha.postulacion.subsidioSinAplicar)}
              onChange={e => onCambio({ ...ficha, postulacion: { ...ficha.postulacion, subsidioSinAplicar: e.target.value === 'null' ? null : e.target.value === 'true' } })}>
              <option value="null">No sé</option><option value="true">Sí</option><option value="false">No</option>
            </select>
          </label>
        </details>

        {faltan.length > 0 && <p role="status">Falta: {faltan.join(', ')}.</p>}
        <button type="button" className="principal ancho" disabled={faltan.length > 0} onClick={onConfirmar}>Confirmar y ver proyectos →</button>
        <button type="button" onClick={() => { setMarcando('hogar'); onCambio(FICHA_VACIA) }}>Borrar mis datos y empezar de cero</button>
        <p className="nota">Tu ficha queda guardada en este navegador. Los lugares que buscas se consultan en internet.</p>
      </div>
      <div className="fijo" ref={mapaRef}>
        <p role="status">Toca el mapa para marcar <strong>{nombreMarcando}</strong>.</p>
        <Mapa puntos={puntos} seleccion={[marcando]} onElegir={setMarcando} onClicMapa={p => poner(marcando, 'Punto marcado', p)} />
      </div>
    </div>
  )
}
