import { type ComponentProps, Suspense, lazy } from 'react'

// MapLibre pesa más que el resto de la app: solo se baja cuando una pantalla muestra un mapa.
const Mapa = lazy(() => import('./Mapa'))

export default function MapaLazy(props: ComponentProps<typeof Mapa>) {
  return (
    <Suspense fallback={<div className="mapa" role="status" aria-label="Cargando el mapa" />}>
      <Mapa {...props} />
    </Suspense>
  )
}
