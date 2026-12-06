// Fuente de cada regla: docs/requisitos-ds19/ y la Res. Ex. 1635/2026. Ahorro (art. 3 b) y núcleo (art. 16) verificados en Ley Chile.
// Las notas no tienen revisión legal: ante la duda, «revisar». Nunca hay un veredicto global.
import type { Ficha, Requisito } from './tipos'

const DS19 = 'https://www.bcn.cl/leychile/navegar?idNorma=1092547'
const RES_1635 = 'https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/11/DS.19_RES.-EX.-1635-2026_2°LLAMADO-DE-FAMILIAS-VULN.-2026.pdf'
const RES_1824 = 'https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf'
const FOLLETO = 'https://www.minvu.gob.cl/wp-content/uploads/2026/03/DS19_folleto.pdf'

export const AVISO_PRIORIDAD = {
  texto: 'Una resolución del Minvu pide inscribirse en Minvu Conecta; en DS19 rige directamente solo en proyectos sobre suelo Serviu, fiscal o público. Pregunta en el Serviu cómo se aplica a tu caso.',
  fuenteUrl: RES_1824,
}

// Texto y fuente de cada requisito. /serviu los toma de aquí: del enlace solo llega el estado.
export const CATALOGO_REQUISITOS: Record<string, { corto: string; texto: string; fuenteUrl: string }> = {
  rsh: { corto: 'Estar dentro del 90% del Registro Social de Hogares', texto: 'Tu hogar debe estar dentro del 90% del Registro Social de Hogares. Hasta el 50% es la ruta de familias vulnerables; entre el 50% y el 90%, la de sectores medios. Sobre el 90% depende del llamado.', fuenteUrl: DS19 },
  'via-vulnerable': { corto: 'Hasta el 50%: entrar con un subsidio anterior sin aplicar', texto: 'Si estás hasta el 50% del Registro Social de Hogares, en la Región Metropolitana se entra con un subsidio anterior sin aplicar (DS49 individual o DS1 tramo 1).', fuenteUrl: RES_1635 },
  ahorro: { corto: 'Ahorro mínimo de 50 UF en sectores medios', texto: 'Ahorro mínimo en sectores medios: 50 UF, o 100 UF si la vivienda supera 1.400 UF (1.500 UF según la zona). Para vulnerables lo fija el llamado; con subsidio sin aplicar puede no exigirse.', fuenteUrl: DS19 },
  'ahorro-acreditado': { corto: 'Ahorro actual igual o mayor al que acreditaste antes', texto: 'Con subsidio previo, el ahorro actual debe ser igual o mayor al que se acreditó al obtenerlo; si es menor, el Serviu libera el cupo.', fuenteUrl: RES_1635 },
  nucleo: { corto: 'Núcleo familiar de 2 o más personas', texto: 'Núcleo familiar de 2 o más personas según el Registro Social de Hogares; se puede postular solo con 60 años o más, o con inscripción en el Registro Nacional de la Discapacidad.', fuenteUrl: DS19 },
  'no-propiedad': { corto: 'Nadie del núcleo es dueño de una vivienda', texto: 'Nadie del núcleo, incluidos cónyuge o conviviente civil, es dueño de una vivienda.', fuenteUrl: RES_1635 },
  'subsidio-antes': { corto: 'No haber aplicado antes un subsidio habitacional', texto: 'En sectores medios, no haber aplicado antes un subsidio habitacional para comprar o construir.', fuenteUrl: FOLLETO },
  documento: { corto: 'Cédula de identidad vigente de todo el núcleo', texto: 'Cédula de identidad vigente (o de extranjero con residencia definitiva) de todo el núcleo.', fuenteUrl: RES_1635 },
  claveunica: { corto: 'ClaveÚnica (hay apoyo presencial si no la tienes)', texto: 'ClaveÚnica en la ruta de vulnerables; sin ella hay apoyo presencial.', fuenteUrl: RES_1635 },
  impedimentos: { corto: 'No tener impedimentos (hay excepciones)', texto: 'No tener impedimentos, por ejemplo una vivienda propia o un subsidio ya aplicado; hay excepciones.', fuenteUrl: DS19 },
  'minvu-conecta': { corto: 'Inscripción en Minvu Conecta', texto: 'Inscripción en Minvu Conecta: una resolución del Minvu la exige, pero los llamados DS19 de 2026 de la Seremi RM no la mencionan.', fuenteUrl: RES_1824 },
}

const si = (v: boolean | null | undefined, cumple: boolean): Requisito['estado'] => (v == null ? 'falta_dato' : v === cumple ? 'cumple' : 'no_cumple')

// Hay algo que evaluar en cuanto se respondió una pregunta (también un «No» o un 0): antes, la lista sería puro «falta dato».
export const hayDatosDeclarados = (p: Ficha['postulacion']): boolean => Object.values(p).some(v => v !== null && v !== undefined)

export function evaluarRequisitos(f: Ficha): Requisito[] {
  const { tramoRSH: t, ahorroUF: a, subsidioSinAplicar: s } = f.postulacion
  const tipo = f.postulacion.tipoSubsidio ?? null
  const acreditado = f.postulacion.ahorroAcreditadoUF ?? null
  const vulnerable = t === null || t <= 50
  const lista: Requisito[] = []
  const agregar = (id: string, estado: Requisito['estado']) => lista.push({ id, ...CATALOGO_REQUISITOS[id], estado })

  agregar('rsh', t === null ? 'falta_dato' : t <= 90 ? 'cumple' : 'revisar')

  if (vulnerable) {
    // Con el tipo declarado manda el tipo; sin él, la pregunta de «subsidio sin aplicar».
    const estado: Requisito['estado'] = tipo !== null
      ? (tipo === 'ninguno' ? 'no_cumple' : 'revisar')
      : t === null || s === null ? 'falta_dato' : s ? 'revisar' : 'no_cumple'
    agregar('via-vulnerable', estado)
  }

  const ahorro: Requisito['estado'] =
    t === null ? 'falta_dato'
      : t <= 50 || t > 90 || s ? 'revisar'
        : a === null ? 'falta_dato'
          : a < 50 ? 'no_cumple' : a < 100 ? 'revisar' : 'cumple'
  agregar('ahorro', ahorro)

  if (s === true || (tipo !== null && tipo !== 'ninguno')) {
    agregar('ahorro-acreditado', a === null || acreditado === null ? 'falta_dato' : a >= acreditado ? 'cumple' : 'no_cumple')
  }

  agregar('nucleo', 'revisar')
  agregar('no-propiedad', si(f.postulacion.duenoVivienda, false))
  if (t === null || t > 50) agregar('subsidio-antes', si(f.postulacion.subsidioAntes, false))
  agregar('documento', si(f.postulacion.cedulaVigente, true))
  if (vulnerable) {
    const c = f.postulacion.claveUnica ?? null
    agregar('claveunica', c === null ? 'falta_dato' : c ? 'cumple' : 'revisar')
  }
  agregar('impedimentos', 'revisar')
  const mc = f.postulacion.minvuConecta ?? null
  agregar('minvu-conecta', mc === null ? 'falta_dato' : mc ? 'cumple' : 'revisar')
  return lista
}
