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
    edad: 38, cuentaAhorro12m: true,
  },
}

// La familia de ejemplo es ficticia: sus datos no necesitan consentimiento para verse.
export const esFamiliaEjemplo = (f: Ficha): boolean =>
  JSON.stringify([f.hogar, f.hogarNombre, f.integrantes, f.postulacion]) ===
  JSON.stringify([FAMILIA_EJEMPLO.hogar, FAMILIA_EJEMPLO.hogarNombre, FAMILIA_EJEMPLO.integrantes, FAMILIA_EJEMPLO.postulacion])

export const PROYECTOS_EJEMPLO = ['195862', '191199']
