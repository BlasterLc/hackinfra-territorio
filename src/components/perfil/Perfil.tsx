import { useEffect, useState } from 'react'
import { entornoDe } from '../../../lib/cliente'
import { comparar, type Datos } from '../../../lib/comparar'
import { pesos, titularAnual } from '../../../lib/formato'
import { esEjemplo, estaVacia, resumenRequisitos } from '../../../lib/perfil'
import { evaluarRequisitos } from '../../../lib/requisitos'
import { resumenFicha } from '../../../lib/conversacion'
import type { Entorno, Ficha } from '../../../lib/tipos'
import { faltantesMinimos } from '../../../lib/validar-ficha'

type Props = { datos: Datos; ficha: Ficha; seleccion: string[]
  onFicha: () => void; onProyectos: () => void; onComparar: () => void; onSiguiente: () => void; onEjemplo: () => void; onBorrar: () => void }

export default function Perfil({ datos, ficha, seleccion, onFicha, onProyectos, onComparar, onSiguiente, onEjemplo, onBorrar }: Props) {
  const [entornoHoy, setEntornoHoy] = useState<Entorno | null>(null)
  useEffect(() => {
    let vivo = true
    setEntornoHoy(null)
    if (ficha.hogar) entornoDe(ficha.hogar, datos).then(e => { if (vivo) setEntornoHoy(e) })
    return () => { vivo = false }
  }, [ficha.hogar?.lat, ficha.hogar?.lon])

  if (estaVacia(ficha) && !seleccion.length) {
    return (
      <section className="tarjeta">
        <h1>Mi perfil</h1>
        <p>Todavía no hay nada guardado en este navegador.</p>
        <div className="fila"><button type="button" className="principal" onClick={onFicha}>Contar sobre mi familia</button><button type="button" onClick={onEjemplo}>Ver con una familia de ejemplo</button></div>
      </section>
    )
  }

  const { hoy, opciones } = comparar(ficha, seleccion, datos, entornoHoy)
  const completa = faltantesMinimos(ficha).length === 0
  const lineas = resumenFicha(ficha)
  const familia = lineas.slice(0, 1 + ficha.integrantes.length), resto = lineas.slice(1 + ficha.integrantes.length)
  const datosDe = (filas: [string, string][]) => <div>{filas.map(([t, v]) => <div key={t} className="dato"><span>{t}</span><span>{v}</span></div>)}</div>

  return (
    <>
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <div><h1>Mi perfil</h1><p className="nota">Guardada solo en este navegador. Sin cuenta: quien use este equipo puede verla.</p></div>
        <div className="fila no-imprimir"><button type="button" onClick={onFicha}>Editar</button><button type="button" onClick={onBorrar}>Borrar mis datos</button></div>
      </div>
      {esEjemplo(ficha) && <p><span className="chip marcado">Familia de ejemplo, ficticia</span></p>}
      <div className="columnas">
        <div>
          <section className="tarjeta"><h2>Mi familia</h2>{datosDe(familia)}</section>
          <section className="tarjeta"><h2>Gastos y postulación</h2>{datosDe(resto)}</section>
        </div>
        <div>
          <section className="titular">
            <small>Mi día hoy, estimado</small>
            <h2><span>{hoy.horasMes === null ? 'Sin dato' : `${Math.round(hoy.horasMes)} horas`}</span> al mes viajando</h2>
            <p>Moverse al mes: {hoy.costoMoverseMes === null ? 'sin dato' : pesos(hoy.costoMoverseMes)}</p>
          </section>
          <section className="tarjeta">
            <h2>Proyectos guardados</h2>
            {opciones.length === 0 ? <p className="nota">Aún no eliges proyectos.</p> : (
              <div>{opciones.map(o => (
                <div key={o.proyecto.id} className="dato">
                  <span>{o.proyecto.nombre}, {o.proyecto.comuna}</span>
                  <span>{completa ? `${titularAnual(o.diferencia).destacado} al año` : 'Completa tu ficha'}</span>
                </div>
              ))}</div>
            )}
            <div className="fila no-imprimir">
              <button type="button" onClick={onProyectos}>{opciones.length ? 'Cambiar' : 'Elegir proyectos'}</button>
              {opciones.length > 0 && <button type="button" className="principal" onClick={onComparar}>Comparar</button>}
            </div>
          </section>
          <section className="tarjeta">
            <h2>Para postular</h2>
            <p>{resumenRequisitos(evaluarRequisitos(ficha))}</p>
            <p className="nota">El Serviu confirma cada requisito.</p>
            <button type="button" className="principal no-imprimir" onClick={onSiguiente}>Ver mi ficha para el Serviu</button>
          </section>
        </div>
      </div>
    </>
  )
}
