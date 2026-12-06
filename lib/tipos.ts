// Contrato común: cambiarlo exige avisar a los tres computadores.
export type Punto = { lat: number; lon: number }
export type Medio = 'auto' | 'transporte'
export type Integrante = { id: string; etiqueta: string; rol: 'trabajo' | 'estudio'
  destino: Punto | null; destinoNombre: string | null; diasSemana: number; medio: Medio
  horaEntrada: string; horaSalida: string; puedeCambiarColegio: boolean }  // horas 'HH:MM'
export type Ficha = { hogar: Punto | null; hogarNombre: string | null; integrantes: Integrante[]
  gastos: { viviendaActual: number | null; otros: number | null; rendimientoKmL: number | null }
  viviendaPorProyecto: Record<string, number | null>
  postulacion: { tramoRSH: number | null; ahorroUF: number | null; subsidioSinAplicar: boolean | null
    // Los de abajo son opcionales: una ficha guardada antes no los trae y se lee como «no sé».
    tipoSubsidio?: TipoSubsidio | null; ahorroAcreditadoUF?: number | null; duenoVivienda?: boolean | null
    subsidioAntes?: boolean | null; cedulaVigente?: boolean | null; claveUnica?: boolean | null; minvuConecta?: boolean | null
    // Para «¿A qué programa postulo?»: edad del postulante, cuenta de ahorro con 12 meses, ingreso mensual (CLP) y personas del núcleo.
    edad?: number | null; cuentaAhorro12m?: boolean | null; ingresoMensualCLP?: number | null; personasNucleo?: number | null } }
export type TipoSubsidio = 'ninguno' | 'ds49-individual' | 'ds49-colectivo' | 'ds1-t1' | 'ds1-t2' | 'ds1-t3' | 'otro'
export type Establecimiento = { nombre: string; tipo: string; publico: boolean; punto: Punto }
export type Colegio = { nombre: string; pago: string; gratuito: boolean | null; regular?: boolean; punto: Punto }
export type Entorno = {
  salud: { nombre: string; tipo: string; publico: boolean; metros: number } | null
  colegios1km: { total: number; gratuitos: number } | null
  colegioCercano: { nombre: string; pago: string; punto: Punto; metros: number } | null
  paradero: { nombre: string; metros: number; recorridos: string[] } | null
  metro: { nombre: string; metros: number } | null
  riesgo: string[] | null
  fueraDeRed?: boolean }      // true = consultado y sin paradero Red a 800 m: transporte «sin dato»               // [] = sin zona marcada; null = sin dato
export type Proyecto = { id: string; nombre: string; comuna: string; punto: Punto; anio: number
  estadoObra: string; viviendas: number; tipoVivienda: string; programa?: 'DS49'; entorno: Entorno }  // sin programa = DS19
export type Precios = { bencinaClpL: number | null; tarifaClp: number | null; tarifaEstudianteClp?: number | null; fecha: string; fuentes: string[] }
export type Trayecto = { km: number; minutos: number; modo: 'pie' | 'auto' | 'transporte' }
export type Evento = { hora: string; texto: string; integranteId: string; tramos?: string[] }  // tramos: recorridos de la red
export type Escenario = { id: string; nombre: string; costoMoverseMes: number | null; viviendaMes: number | null
  totalMes: number | null; kmSemana: number | null; horasMes: number | null
  eventos: Evento[]; entorno: Entorno | null; faltan: string[] }
export type EscenarioMinimo = Pick<Escenario, 'nombre' | 'costoMoverseMes' | 'horasMes'>
export type Requisito = { id: string; corto: string; texto: string; fuenteUrl: string
  estado: 'cumple' | 'no_cumple' | 'falta_dato' | 'revisar' }
export type PropsEntrada = { ficha: Ficha; onCambio: (f: Ficha) => void; onConfirmar: () => void }
