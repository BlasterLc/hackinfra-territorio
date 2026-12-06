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
