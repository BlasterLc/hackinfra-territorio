// Textos de «qué hago ahora». Fuente: docs/requisitos-ds19/ (Res. Ex. 1.824 y página de Minvu Conecta).
import { AVISO_PRIORIDAD } from './requisitos'

export type PasoSiguiente = { titulo: string; detalle: string; url?: string }

export const pasosSiguientes = (): PasoSiguiente[] => [
  { titulo: 'Inscríbete en Minvu Conecta', detalle: 'No es una postulación ni la inscripción a un subsidio.', url: 'https://www.minvu.gob.cl/contactenos/minvu-conecta/' },
  { titulo: 'Revisa lo que quedó pendiente', detalle: 'Confirma cada requisito «por revisar» o con dato faltante.' },
  { titulo: 'Ve al Serviu con tu ficha', detalle: 'Pregunta por el llamado vigente y confirma la disponibilidad del proyecto.' },
]

export const marcaPrioridad = (subsidioSinAplicar: boolean | null): { titulo: string; texto: string; url: string } | null =>
  subsidioSinAplicar !== true ? null : {
    titulo: 'Subsidio sin aplicar',
    texto: 'La Res. Ex. 1.824 lo considera criterio de priorización. En DS19 rige directamente solo en proyectos sobre suelo Serviu, fiscal o público.',
    url: AVISO_PRIORIDAD.fuenteUrl,
  }
