// Fuente de cada regla: docs/requisitos-ds19/. Ahorro (art. 3 b) y núcleo (art. 16) verificados en Ley Chile.
// Las notas no tienen revisión legal: ante la duda, «revisar». Nunca hay un veredicto global.
import type { Ficha, Requisito } from './tipos'

const DS19 = 'https://www.bcn.cl/leychile/navegar?idNorma=1092547'

export const AVISO_PRIORIDAD = {
  texto: 'La Res. Ex. 1.824 pide inscribirse en Minvu Conecta; en DS19 rige directamente solo en proyectos sobre suelo Serviu, fiscal o público. Pregunta en el Serviu cómo se aplica a tu caso.',
  fuenteUrl: 'https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf',
}

export function evaluarRequisitos(f: Ficha): Requisito[] {
  const { tramoRSH: t, ahorroUF: a, subsidioSinAplicar: s } = f.postulacion
  const lista: Requisito[] = []
  const agregar = (id: string, texto: string, estado: Requisito['estado']) => lista.push({ id, texto, estado, fuenteUrl: DS19 })

  agregar('rsh', 'Registro Social de Hogares hasta el 90% (familias vulnerables hasta 50%; sectores medios sobre 50% y hasta 90%). Sobre 90% depende del llamado.',
    t === null ? 'falta_dato' : t <= 90 ? 'cumple' : 'revisar')

  if (t === null || t <= 50)
    agregar('via-vulnerable', 'Con hasta 50% del Registro Social de Hogares, en la Región Metropolitana se ingresa con un subsidio DS49 individual o DS1 tramo 1 sin aplicar.',
      t === null || s === null ? 'falta_dato' : s ? 'revisar' : 'no_cumple')

  const ahorro: Requisito['estado'] =
    t === null ? 'falta_dato'
      : t <= 50 || t > 90 || s ? 'revisar'
        : a === null ? 'falta_dato'
          : a < 50 ? 'no_cumple' : a < 100 ? 'revisar' : 'cumple'
  agregar('ahorro', 'Ahorro mínimo en sectores medios: 50 UF, o 100 UF si la vivienda supera 1.400 UF (1.500 UF según la zona). Para vulnerables lo fija el llamado; con subsidio sin aplicar puede no exigirse.', ahorro)

  agregar('nucleo', 'Núcleo familiar de 2 o más personas según el Registro Social de Hogares; se puede postular solo con 60 años o más, o con inscripción en el Registro Nacional de la Discapacidad.', 'revisar')
  agregar('documento', 'Cédula de identidad (o de extranjero con permanencia definitiva) de todo el núcleo.', 'revisar')
  agregar('impedimentos', 'No tener los impedimentos del artículo 17 (por ejemplo, vivienda propia o subsidio ya aplicado); hay excepciones.', 'revisar')
  return lista
}

export const ETIQUETA_ESTADO: Record<Requisito['estado'], string> = {
  cumple: 'Según lo declarado, se cumple',
  no_cumple: 'Según lo declarado, no se cumple',
  falta_dato: 'Falta un dato',
  revisar: 'Revisar con el Serviu',
}

const FOLLETO = 'https://www.minvu.gob.cl/wp-content/uploads/2026/03/DS19_folleto.pdf'
const FICHA_DS19 = 'https://www.minvu.gob.cl/beneficio/vivienda/informacion-para-familias-con-o-sin-subsidio-interesadas-en-incorporarse-a-proyectos-ds-19/'
const RES_1635 = 'https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/11/DS.19_RES.-EX.-1635-2026_2°LLAMADO-DE-FAMILIAS-VULN.-2026.pdf'

// Lo que la familia lleva a la oficina. Fuente: docs/requisitos-ds19/operacion-2026.md (documentos por ruta).
export const DOCUMENTOS: { texto: string; fuenteUrl: string }[] = [
  { texto: 'Cédula de identidad vigente de quien postula. Extranjeros: cédula con residencia definitiva.', fuenteUrl: FOLLETO },
  { texto: 'ClaveÚnica, para inscribirse en los llamados de familias vulnerables (sin ella hay apoyo presencial en el Serviu).', fuenteUrl: RES_1635 },
  { texto: 'Registro Social de Hogares actualizado, con las personas del núcleo declaradas.', fuenteUrl: FICHA_DS19 },
  { texto: 'Comprobante del subsidio vigente, si ya tienen uno (DS49 o DS1 tramo 1).', fuenteUrl: RES_1635 },
  { texto: 'Cuenta de ahorro para la vivienda: cartola con el saldo y la antigüedad.', fuenteUrl: FOLLETO },
  { texto: 'Declaración de núcleo familiar y de no propiedad habitacional, y declaración jurada de postulación (se firman en el trámite).', fuenteUrl: FICHA_DS19 },
  { texto: 'Poder simple, si va un familiar directo en lugar de quien postula.', fuenteUrl: RES_1635 },
]

// Lo que el Serviu comprueba y esta ficha todavía no pregunta. Se muestra como «a comprobar», nunca como dato.
export const A_COMPROBAR: { texto: string; fuenteUrl: string }[] = [
  { texto: 'Tipo de subsidio que tiene (DS49 individual o DS1 tramo 1), si está vigente y desde cuándo (en DS1 tramo 1, hasta 60 meses).', fuenteUrl: RES_1635 },
  { texto: 'Ahorro actual igual o mayor al ahorro acreditado cuando obtuvo el subsidio; si es menor, el Serviu libera el cupo.', fuenteUrl: RES_1635 },
  { texto: 'Que las personas del núcleo estén en el Registro Social de Hogares actual.', fuenteUrl: RES_1635 },
  { texto: 'Que nadie del núcleo sea dueño de una vivienda, y que no haya aplicado antes un subsidio habitacional.', fuenteUrl: FICHA_DS19 },
  { texto: 'Edad de 18 años o más y, con más de 90% en el Registro Social de Hogares, el ingreso mensual del núcleo contra el tope del llamado.', fuenteUrl: FOLLETO },
  { texto: 'Inscripción en Minvu Conecta, cuando el proyecto está sobre suelo público.', fuenteUrl: AVISO_PRIORIDAD.fuenteUrl },
]
