import { useState } from 'react'
import { faltantesMinimos, nuevoIntegrante, numeroOpcional } from '../../../lib/validar-ficha'
import type { Integrante, PropsEntrada, Punto } from '../../../lib/tipos'
import Mapa from '../mapa/Mapa'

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
  const cambiar = (id: string, parte: Partial<Integrante>) =>
    onCambio({ ...ficha, integrantes: ficha.integrantes.map(i => (i.id === id ? { ...i, ...parte } : i)) })
  const marcar = (p: Punto) => {
    if (marcando === 'hogar') onCambio({ ...ficha, hogar: p, hogarNombre: 'Punto marcado' })
    else cambiar(marcando, { destino: p, destinoNombre: 'Punto marcado' })
  }
  const puntos = [
    ...(ficha.hogar ? [{ id: 'hogar', punto: ficha.hogar, etiqueta: 'Casa' }] : []),
    ...ficha.integrantes.flatMap(i => (i.destino ? [{ id: i.id, punto: i.destino, etiqueta: `Destino de ${i.etiqueta}` }] : [])),
  ]
  const nombreMarcando = marcando === 'hogar' ? 'su casa' : `el destino de ${ficha.integrantes.find(i => i.id === marcando)?.etiqueta ?? ''}`

  return (
    <div className="dos">
      <div>
        <p role="status">Toca el mapa para marcar <strong>{nombreMarcando}</strong>. Basta una esquina cercana.</p>
        <Mapa puntos={puntos} seleccion={[marcando]} onElegir={setMarcando} onClicMapa={marcar} />
      </div>
      <form onSubmit={e => { e.preventDefault(); if (!faltan.length) onConfirmar() }}>
        <button type="button" aria-pressed={marcando === 'hogar'} onClick={() => setMarcando('hogar')}>
          Casa: {ficha.hogarNombre ?? 'sin marcar'}
        </button>

        {ficha.integrantes.map(i => (
          <fieldset key={i.id}>
            <legend>{i.etiqueta}</legend>
            <button type="button" aria-pressed={marcando === i.id} onClick={() => setMarcando(i.id)}>
              {i.rol === 'trabajo' ? 'Trabajo' : 'Colegio o estudio'}: {i.destinoNombre ?? 'sin marcar'}
            </button>
            <label className="campo">Días por semana
              <input type="number" min="1" max="7" value={i.diasSemana}
                onChange={e => cambiar(i.id, { diasSemana: Math.min(7, Math.max(1, Number(e.target.value) || 1)) })} />
            </label>
            <label className="campo">Cómo va
              <select value={i.medio} onChange={e => cambiar(i.id, { medio: e.target.value as Integrante['medio'] })}>
                <option value="transporte">Transporte público</option>
                <option value="auto">Auto</option>
              </select>
            </label>
            <label className="campo">Entra
              <input type="time" required value={i.horaEntrada} onChange={e => cambiar(i.id, { horaEntrada: e.target.value })} />
            </label>
            <label className="campo">Sale
              <input type="time" required value={i.horaSalida} onChange={e => cambiar(i.id, { horaSalida: e.target.value })} />
            </label>
            {i.rol === 'estudio' && (
              <label><input type="checkbox" checked={i.puedeCambiarColegio}
                onChange={e => cambiar(i.id, { puedeCambiarColegio: e.target.checked })} /> Podría cambiar a un colegio cercano</label>
            )}
            <button type="button" onClick={() => { setMarcando('hogar'); onCambio({ ...ficha, integrantes: ficha.integrantes.filter(x => x.id !== i.id) }) }}>Quitar</button>
          </fieldset>
        ))}

        <p>
          {(['trabajo', 'estudio'] as const).map(rol => (
            <button key={rol} type="button" onClick={() => {
              const nuevo = nuevoIntegrante(ficha.integrantes, rol)
              onCambio({ ...ficha, integrantes: [...ficha.integrantes, nuevo] })
              setMarcando(nuevo.id)
            }}>{rol === 'trabajo' ? 'Agregar quien trabaja' : 'Agregar quien estudia'}</button>
          ))}
        </p>

        <details>
          <summary>Gastos (opcional)</summary>
          <Monto nombre="Arriendo o dividendo hoy, al mes ($)" valor={ficha.gastos.viviendaActual}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, viviendaActual: n } })} />
          <Monto nombre="Otros gastos del hogar, al mes ($)" valor={ficha.gastos.otros}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, otros: n } })} />
          <Monto nombre="Rendimiento del auto (km por litro)" valor={ficha.gastos.rendimientoKmL}
            onValor={n => onCambio({ ...ficha, gastos: { ...ficha.gastos, rendimientoKmL: n || null } })} />
        </details>

        <details>
          <summary>Datos de postulación (opcional)</summary>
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

        {faltan.length > 0 && <p>Falta: {faltan.join(', ')}.</p>}
        <button type="submit" disabled={faltan.length > 0}>Ver proyectos</button>
      </form>
    </div>
  )
}
