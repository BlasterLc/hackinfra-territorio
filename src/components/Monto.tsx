import { numeroOpcional } from '../../lib/validar-ficha'

export default function Monto({ nombre, valor, onValor }: { nombre: string; valor: number | null; onValor: (n: number | null) => void }) {
  return (
    <label className="campo">
      {nombre}
      <input type="number" min="0" inputMode="numeric" placeholder="no sé todavía" value={valor ?? ''}
        onChange={e => onValor(numeroOpcional(e.target.value))} />
    </label>
  )
}
