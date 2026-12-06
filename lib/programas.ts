// «¿A qué programa postulo?»: un resultado por programa, solo con lo que la familia declaró.
// Reglas: docs/requisitos-subsidios/programas.json (fichas ChileAtiende y Res. Ex. 1.649 y 1.650 de 2026) y lib/requisitos.ts (DS19).
// Nunca hay un veredicto global: los estados son «cumple según lo declarado», «por revisar», «no cumple» y «falta dato».
import { evaluarRequisitos } from './requisitos'
import type { Ficha, Requisito } from './tipos'

export type IdPrograma = 'ds19' | 'ds49' | 'ds1'
export type ResultadoPrograma = {
  id: IdPrograma; nombre: string; estado: Requisito['estado']; motivo: string
  faltan: string[]            // lo que habría que saber para decidir
  fuenteUrl: string
  camino: 'mapa' | 'enlace'   // mapa: seguimos en la app; enlace: hay que ir al sitio oficial
  enlaceUrl?: string
}

export const NOMBRE_PROGRAMA: Record<IdPrograma, string> = {
  ds19: 'DS19 · Integración social y territorial',
  ds49: 'DS49 · Fondo Solidario, postulación individual',
  ds1: 'DS1 · Sectores medios',
}

const URL_DS19 = 'https://www.bcn.cl/leychile/navegar?idNorma=1092547'
const URL_DS49 = 'https://www.chileatiende.gob.cl/fichas/37960'
const URL_DS1 = 'https://www.chileatiende.gob.cl/fichas/19094'
export const URL_PORTAL_DS1 = 'https://encuentratuvivienda.minvu.cl/'

// Tope de ingreso mensual del núcleo para el tramo 3 con RSH sobre 90%. Cambia en cada llamado:
// segundo llamado nacional 2026 (Res. Ex. 1.650, 22-oct-2026), grupo de regiones que incluye la Metropolitana.
export const TOPE_INGRESO_T3_CLP: Record<'1' | '2' | '3' | '4', number> = { '1': 2_056_547, '2': 2_879_166, '3': 3_208_214, '4': 3_537_261 }
export const topeIngresoT3 = (personas: number): number => TOPE_INGRESO_T3_CLP[String(Math.min(Math.max(Math.round(personas), 1), 4)) as '1' | '2' | '3' | '4']

type P = Ficha['postulacion']

const F = {
  rsh: 'tramo del RSH', ahorro: 'ahorro actual', dueno: 'si alguien del núcleo es dueño de una vivienda',
  usoSubsidio: 'si usaron antes un subsidio', edad: 'edad', cuenta: 'si la cuenta de ahorro tiene 12 meses',
  ingreso: 'ingreso mensual del grupo', personas: 'personas del núcleo', previo: 'subsidio previo sin aplicar',
} as const

const unicos = (xs: string[]) => [...new Set(xs)]
const resultado = (r: Omit<ResultadoPrograma, 'nombre'>): ResultadoPrograma => ({ ...r, nombre: NOMBRE_PROGRAMA[r.id] })

// ---------- DS49 ----------
function ds49(p: P): ResultadoPrograma {
  const base = { id: 'ds49' as const, fuenteUrl: URL_DS49, camino: 'enlace' as const, enlaceUrl: URL_DS49 }
  const no = (motivo: string) => resultado({ ...base, estado: 'no_cumple', motivo, faltan: [] })
  if (p.edad != null && p.edad < 18) return no('Hay que tener 18 años o más.')
  if (p.duenoVivienda === true) return no('El DS49 es para quien no tiene vivienda; alguien del núcleo ya es dueño.')
  if (p.subsidioAntes === true) return no('No se puede haber usado antes otro subsidio habitacional.')
  if (p.tramoRSH != null && p.tramoRSH > 40) return no('El DS49 es para el 40% más vulnerable del Registro Social de Hogares.')
  if (p.ahorroUF != null && p.ahorroUF < 10) return no('El ahorro mínimo del DS49 es 10 UF.')
  const faltan = [p.tramoRSH == null && F.rsh, p.ahorroUF == null && F.ahorro, p.duenoVivienda == null && F.dueno].filter(Boolean) as string[]
  if (faltan.length) return resultado({ ...base, estado: 'falta_dato', motivo: 'Falta saber: ' + faltan.join(', ') + '.', faltan })
  return resultado({ ...base, estado: 'cumple', faltan: [], motivo: 'Cumple lo declarado: RSH hasta 40%, ahorro de 10 UF o más y sin vivienda. El llamado de agosto de 2025 no se realizó: confirma en el Serviu si hay un llamado abierto, el núcleo familiar y la cuenta de ahorro.' })
}

// ---------- DS1 ----------
type Tramo = { n: 1 | 2 | 3 | 4; ahorro: number; rsh: number; mayor?: { edad: number; rsh: number }; cuenta12: boolean }
const TRAMOS: Tramo[] = [
  { n: 1, ahorro: 30, rsh: 60, mayor: { edad: 65, rsh: 90 }, cuenta12: true },
  { n: 2, ahorro: 40, rsh: 80, mayor: { edad: 60, rsh: 90 }, cuenta12: true },
  { n: 3, ahorro: 80, rsh: 90, cuenta12: true },
  { n: 4, ahorro: 200, rsh: 90, cuenta12: false },
]
type Eval = { r: 'si' | 'no' | 'falta'; faltan: string[]; razon?: string }

function evaluarTramo(p: P, edad: number, t: Tramo): Eval {
  const faltan: string[] = []
  let razon: string | undefined
  if (p.ahorroUF == null) faltan.push(F.ahorro)
  else if (p.ahorroUF < t.ahorro) razon ??= `ahorro:${t.n}`
  if (p.duenoVivienda == null) faltan.push(F.dueno)
  if (p.tramoRSH == null) faltan.push(F.rsh)
  else {
    const tope = t.mayor && edad >= t.mayor.edad ? t.mayor.rsh : t.rsh
    if (p.tramoRSH > tope) {
      if (t.n === 3 && p.tramoRSH > 90) {
        if (p.ingresoMensualCLP == null) faltan.push(F.ingreso)
        if (p.personasNucleo == null) faltan.push(F.personas)
        if (p.ingresoMensualCLP != null && p.personasNucleo != null && p.ingresoMensualCLP > topeIngresoT3(p.personasNucleo)) razon ??= 'ingreso'
      } else razon ??= `rsh:${t.n}`
    }
  }
  if (t.cuenta12) { if (p.cuentaAhorro12m == null) faltan.push(F.cuenta); else if (!p.cuentaAhorro12m) razon ??= 'cuenta' }
  if (razon) return { r: 'no', faltan: [], razon }
  return faltan.length ? { r: 'falta', faltan } : { r: 'si', faltan: [] }
}

// Si no se sabe la edad, se evalúa como joven y como adulto mayor: solo se pregunta cuando la respuesta cambia el resultado.
function evaluarTramoConEdad(p: P, t: Tramo): Eval {
  if (p.edad != null) return evaluarTramo(p, p.edad, t)
  const a = evaluarTramo(p, 30, t), b = evaluarTramo(p, 99, t)
  if (a.r === b.r) return a.r === 'falta' ? { r: 'falta', faltan: unicos([...a.faltan, ...b.faltan]) } : a
  return { r: 'falta', faltan: unicos([F.edad, ...a.faltan, ...b.faltan]) }
}

function ds1(p: P): ResultadoPrograma {
  const base = { id: 'ds1' as const, fuenteUrl: URL_DS1, camino: 'enlace' as const, enlaceUrl: URL_PORTAL_DS1 }
  const no = (motivo: string) => resultado({ ...base, estado: 'no_cumple', motivo, faltan: [] })
  if (p.edad != null && p.edad < 18) return no('Hay que tener 18 años o más.')
  if (p.duenoVivienda === true) return no('El DS1 es para quien no tiene vivienda ni un sitio con destino habitacional.')
  if (p.subsidioAntes === true) return no('No puede postular quien ya aplicó antes un subsidio para comprar o construir.')

  const evals = TRAMOS.map(t => ({ t, e: evaluarTramoConEdad(p, t) }))
  const si = evals.filter(x => x.e.r === 'si').map(x => x.t.n)
  const falta = evals.filter(x => x.e.r === 'falta')

  if (si.length) {
    const lista = si.length === 1 ? `el tramo ${si[0]}` : `los tramos ${si.slice(0, -1).join(', ')} y ${si[si.length - 1]}`
    const sinUsar = p.subsidioSinAplicar === true || (p.tipoSubsidio != null && p.tipoSubsidio !== 'ninguno')
    if (sinUsar) return resultado({ ...base, estado: 'revisar', faltan: [], motivo: `Cumple lo declarado para ${lista}, pero un subsidio recibido y no usado no aparece en la norma que leímos: confirma en el Serviu.` })
    return resultado({ ...base, estado: 'cumple', faltan: [], motivo: `Cumple lo declarado para ${lista}. El Serviu confirma cada requisito.` })
  }
  if (falta.length) {
    const faltan = unicos(falta.flatMap(x => x.e.faltan))
    return resultado({ ...base, estado: 'falta_dato', motivo: 'Falta saber: ' + faltan.join(', ') + '.', faltan })
  }
  // Ningún tramo: se explica el obstáculo del tramo más alto que el ahorro permite.
  const [t1] = TRAMOS
  if (p.ahorroUF != null && p.ahorroUF < t1.ahorro) return no(`El ahorro mínimo del DS1 es ${t1.ahorro} UF (tramo 1).`)
  const razones = evals.map(x => x.e.razon)
  if (razones.every(r => r === 'cuenta' || r?.startsWith('ahorro'))) return no('La cuenta de ahorro debe tener al menos 12 meses de antigüedad (los tramos 1 a 3).')
  if (razones.includes('ingreso')) return no('Con el RSH sobre 90%, el ingreso del grupo supera el tope del tramo 3 de este llamado.')
  return no('El tramo del Registro Social de Hogares supera el máximo de los tramos que tu ahorro permite.')
}

// ---------- DS19 ----------
const NUCLEO_DS19 = ['rsh', 'via-vulnerable', 'ahorro', 'no-propiedad', 'subsidio-antes']
const FALTA_DS19: Record<string, string> = { rsh: F.rsh, 'via-vulnerable': F.previo, ahorro: F.ahorro, 'no-propiedad': F.dueno, 'subsidio-antes': F.usoSubsidio }

function ds19(f: Ficha): ResultadoPrograma {
  const base = { id: 'ds19' as const, fuenteUrl: URL_DS19, camino: 'mapa' as const }
  const reqs = evaluarRequisitos(f).filter(r => NUCLEO_DS19.includes(r.id))
  const no = reqs.find(r => r.estado === 'no_cumple')
  if (no) return resultado({ ...base, estado: 'no_cumple', faltan: [], motivo: `No cumple: ${no.corto.charAt(0).toLowerCase()}${no.corto.slice(1)}.` })
  const faltan = unicos(reqs.filter(r => r.estado === 'falta_dato').map(r => FALTA_DS19[r.id]))
  if (faltan.length) return resultado({ ...base, estado: 'falta_dato', faltan, motivo: 'Falta saber: ' + faltan.join(', ') + '.' })
  if (reqs.some(r => r.estado === 'revisar')) return resultado({ ...base, estado: 'revisar', faltan: [], motivo: 'Cumple lo que declaraste, pero quedan requisitos por revisar con el Serviu.' })
  return resultado({ ...base, estado: 'cumple', faltan: [], motivo: 'Cumple lo declarado. El Serviu confirma cada requisito.' })
}

export const evaluarProgramas = (f: Ficha): ResultadoPrograma[] => [ds19(f), ds49(f.postulacion), ds1(f.postulacion)]
