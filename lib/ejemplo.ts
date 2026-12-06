import type { Ficha } from './tipos'

export const FICHA_VACIA: Ficha = {
  hogar: null, hogarNombre: null, integrantes: [],
  gastos: { viviendaActual: null, otros: null, rendimientoKmL: null },
  viviendaPorProyecto: {},
  postulacion: { tramoRSH: null, ahorroUF: null, subsidioSinAplicar: null },
}

// Familia ficticia sobre territorio real. El arriendo es un valor de ejemplo.
export const FAMILIA_EJEMPLO: Ficha = {
  ...FICHA_VACIA,
  hogar: { lat: -33.4255, lon: -70.744 },
  hogarNombre: 'Cerro Navia',
  integrantes: [
    { id: 'adulto-1', etiqueta: 'Adulto 1', rol: 'trabajo',
      destino: { lat: -33.443, lon: -70.654 }, destinoNombre: 'Santiago centro',
      diasSemana: 5, medio: 'transporte', horaEntrada: '08:30', horaSalida: '18:00',
      puedeCambiarColegio: false },
    { id: 'estudiante-1', etiqueta: 'Estudiante 1', rol: 'estudio',
      destino: { lat: -33.4372, lon: -70.6506 }, destinoNombre: 'Santiago centro',
      diasSemana: 5, medio: 'transporte', horaEntrada: '08:00', horaSalida: '15:30',
      puedeCambiarColegio: true },
  ],
  gastos: { viviendaActual: 300000, otros: null, rendimientoKmL: null },
  // Datos de postulación ficticios, completos, para que el ejemplo muestre una ficha terminada.
  postulacion: {
    tramoRSH: 60, ahorroUF: 100, subsidioSinAplicar: false, tipoSubsidio: 'ninguno', ahorroAcreditadoUF: null,
    duenoVivienda: false, subsidioAntes: false, cedulaVigente: true, claveUnica: true, minvuConecta: true,
  },
}

// La familia de ejemplo es ficticia: sus datos no necesitan consentimiento para verse.
export const esFamiliaEjemplo = (f: Ficha): boolean =>
  JSON.stringify([f.hogar, f.hogarNombre, f.integrantes, f.postulacion]) ===
  JSON.stringify([FAMILIA_EJEMPLO.hogar, FAMILIA_EJEMPLO.hogarNombre, FAMILIA_EJEMPLO.integrantes, FAMILIA_EJEMPLO.postulacion])

// Lo que muestra la portada: el resultado de Comparar para la familia de ejemplo en Andes Quilicura III
// (Estudiante 1: ida y vuelta, en minutos desde las 07:00). Es una estimación ficticia; si cambian los datos, se actualiza aquí.
export const HORAS_EJEMPLO = {
  horas: 316,
  proyecto: 'Andes Quilicura III',
  etiqueta: 'Estudiante 1',
  hoy: [[17, 60], [510, 553]] as [number, number][],
  alla: [[53, 60], [510, 517]] as [number, number][],
}

export const PROYECTOS_EJEMPLO = ['191127', '191199']
