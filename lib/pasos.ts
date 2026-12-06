// Textos de «qué hago ahora». Fuente: docs/requisitos-ds19/ (Res. Ex. 1.824 y página de Minvu Conecta).
import { AVISO_PRIORIDAD } from './requisitos'
import type { Ficha, TipoSubsidio } from './tipos'

export type PasoSiguiente = { titulo: string; detalle: string; url?: string; hecho?: boolean }

export const URL_MINVU_CONECTA = 'https://www.minvu.gob.cl/contactenos/minvu-conecta/'

// El primer paso refleja lo que la familia declaró: hecho solo si dijo que sí. Los otros no se marcan solos.
export const pasosSiguientes = (minvuConecta?: boolean | null): PasoSiguiente[] => [
  { titulo: 'Inscríbete en Minvu Conecta', detalle: 'No es una postulación ni la inscripción a un subsidio.', url: URL_MINVU_CONECTA, hecho: minvuConecta === true },
  { titulo: 'Revisa lo que quedó pendiente', detalle: 'Confirma cada requisito «por revisar» o con dato faltante.' },
  { titulo: 'Ve al Serviu con tu ficha', detalle: 'Pregunta por el llamado vigente y confirma la disponibilidad del proyecto.' },
]

export const marcaPrioridad = (subsidioSinAplicar: boolean | null): { titulo: string; texto: string; url: string } | null =>
  subsidioSinAplicar !== true ? null : {
    titulo: 'Subsidio sin aplicar',
    texto: 'La Res. Ex. 1.824 lo considera criterio de priorización. En DS19 rige directamente solo en proyectos sobre suelo Serviu, fiscal o público.',
    url: AVISO_PRIORIDAD.fuenteUrl,
  }

export const NOMBRE_SUBSIDIO: Record<TipoSubsidio, string> = {
  ninguno: 'Ninguno', 'ds49-individual': 'DS49 individual', 'ds49-colectivo': 'DS49 colectivo',
  'ds1-t1': 'DS1 tramo 1', 'ds1-t2': 'DS1 tramo 2', 'ds1-t3': 'DS1 tramo 3', otro: 'Otro',
}

const sn = (v: boolean | null | undefined) => (v == null ? 'Sin dato' : v ? 'Sí' : 'No')
const uf = (n: number | null | undefined) => (n == null ? 'Sin dato' : `${String(n).replace('.', ',')} UF`)

// Lo que la familia declaró, para la hoja que se lleva al Serviu. El enlace y el QR no llevan estos valores.
export function valoresDeclarados(f: Ficha): [string, string][] {
  const p = f.postulacion
  return [
    ['Tramo del Registro Social de Hogares', p.tramoRSH === null ? 'Sin dato' : `${p.tramoRSH}%`],
    ['Ahorro actual', uf(p.ahorroUF)],
    ['Subsidio previo', p.tipoSubsidio ? NOMBRE_SUBSIDIO[p.tipoSubsidio] : 'Sin dato'],
    ['Subsidio sin aplicar', sn(p.subsidioSinAplicar)],
    // Sin subsidio previo sin aplicar, este dato no existe: «No aplica», no «Sin dato».
    ['Ahorro al obtener el subsidio', p.ahorroAcreditadoUF == null && (p.subsidioSinAplicar === false || p.tipoSubsidio === 'ninguno') ? 'No aplica' : uf(p.ahorroAcreditadoUF)],
    ['Dueño de una vivienda', sn(p.duenoVivienda)],
    ['Usó antes un subsidio', sn(p.subsidioAntes)],
    ['Cédula vigente', sn(p.cedulaVigente)],
    ['Tiene ClaveÚnica', sn(p.claveUnica)],
    ['Inscrito en Minvu Conecta', sn(p.minvuConecta)],
  ]
}

// Con tres o más datos sin declarar se muestran como un solo aviso, no como una columna de «Sin dato».
export function agruparValores(v: [string, string][]): { declarados: [string, string][]; pendientes: string[] } {
  const pendientes = v.filter(([, x]) => x === 'Sin dato').map(([t]) => t)
  return pendientes.length < 3 ? { declarados: v, pendientes: [] } : { declarados: v.filter(([, x]) => x !== 'Sin dato'), pendientes }
}

// Informativos, sin campo: no cambian ningún requisito.
export const AVISOS_INFORMATIVOS = [
  { texto: 'Participar en el Plan de Integración Social es obligatorio.', fuenteUrl: 'https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/11/DS.19_RES.-EX.-1635-2026_2°LLAMADO-DE-FAMILIAS-VULN.-2026.pdf' },
  { texto: 'No hay un requisito publicado de preaprobación de crédito para DS19; el banco la pide solo si el ahorro, el subsidio y los bonos no cubren el precio.', fuenteUrl: 'https://www.minvu.gob.cl/wp-content/uploads/2026/03/DS19_folleto.pdf' },
]
