// Fracción del viaje recorrida a un minuto dado, para animar «hoy» contra el proyecto.
export const avance = (minutosViaje: number, minutoActual: number): number =>
  minutosViaje <= 0 ? 1 : Math.min(1, Math.max(0, minutoActual / minutosViaje))
