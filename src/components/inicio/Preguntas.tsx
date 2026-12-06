import { PREGUNTAS } from './preguntas'

export default function Preguntas() {
  return (
    <section className="faq" aria-labelledby="faq-titulo">
      <h2 id="faq-titulo">Preguntas frecuentes</h2>
      {PREGUNTAS.map(([q, r]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{r}</p>
        </details>
      ))}
    </section>
  )
}
