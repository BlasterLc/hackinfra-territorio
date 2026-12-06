# Datos y cifras

Cifras reales, con fuente y fecha, para el pitch y para el producto. Investigación del 5-dic.

## Reglas para usar estas cifras

- **Dato:** viene de una fuente citada. Se puede decir tal cual, nombrando la fuente.
- **Cálculo:** operación nuestra sobre datos citados. Se dice «según nuestro cálculo».
- **Estimación:** usa al menos un supuesto nuestro. Se dice «estimamos» y se nombra el supuesto.
- Si una cifra no está aquí, no la usamos en el pitch sin buscar fuente.
- Varias fuentes son prensa que cita un estudio. Si un juez pregunta, se nombra el estudio original.

## Archivos

| Archivo | Qué responde |
|---|---|
| [01-subsidios-sin-aplicar.md](01-subsidios-sin-aplicar.md) | Cuántos subsidios entrega el Estado y no se usan, y por qué se pierden |
| [02-plata-que-pierde-el-estado.md](02-plata-que-pierde-el-estado.md) | Cuánto valen esos subsidios y qué escenarios de impacto podemos prometer |
| [03-congestion-municipal.md](03-congestion-municipal.md) | Por qué la orientación a las familias es un cuello de botella |
| [04-minvu-conecta.md](04-minvu-conecta.md) | Qué hace la plataforma del Minvu, qué le falta y cómo nos posicionamos |
| [05-oferta-aplicable.md](05-oferta-aplicable.md) | Dónde hay y dónde falta oferta para usar subsidios, y cómo generarla |
| [06-familias-e-impacto.md](06-familias-e-impacto.md) | Déficit, arriendo, niños, ubicación y evidencia de impacto |
| [07-comunas-rm.md](07-comunas-rm.md) | Recopilación por comuna: DS19, DS49 y campamentos; qué falta para completarla |
| [08-serviu-y-minvu.md](08-serviu-y-minvu.md) | La congestión del sistema en cifras, recursos del Serviu y cómo los descongestionamos |
| [09-subsidios-deficit-rsh-croma.md](09-subsidios-deficit-rsh-croma.md) | Subsidios otorgados y pagados en la RM por programa y año, déficit del Censo 2024 en las 52 comunas y hogares por tramo del RSH |
| [10-institucional-y-legal-croma.md](10-institucional-y-legal-croma.md) | Atenciones del Serviu RM, dictámenes de Contraloría, ley de datos personales y cifras de Minvu Conecta |
| [cifras.csv](cifras.csv) | Todas las cifras en una tabla, para la app o las láminas |
| [comunas-rm.csv](comunas-rm.csv) | Tabla por comuna generada por `calculos.py` |
| [ds19-rm-desde-2023.csv](ds19-rm-desde-2023.csv) | Proyectos DS19 de la RM declarados desde 2023 (capa Minvu) |
| [ds49-rm-desde-2023.csv](ds49-rm-desde-2023.csv) | Proyectos DS49 de la RM declarados desde 2023 (capa Minvu) |
| [campamentos-rm-2026.csv](campamentos-rm-2026.csv) | Campamentos de la RM, catastro Minvu 2026 |
| [calculos.py](calculos.py) | Recalcula las estimaciones con la UF del día |

El guion y las cifras clave del pitch están en [../pitch.md](../pitch.md).

## Pendientes

- Regenerar los CSV de DS19, DS49 y campamentos con un script contra las capas del Minvu: se
  transcribieron desde consultas y traen filas idénticas que pueden ser duplicados.
- La cifra de 44.243 quedó confirmada en la nota de la Cámara del 15-sep-2026.
- Pedir a una municipalidad cifras de atención en su oficina de vivienda (no hay datos públicos).
- Ley 21.719 de datos personales: según una sola fuente (Ley 21.855, D.O. 23-nov-2026) entra en
  vigor el 15-oct-2027 y no el 1-dic-2026; la ficha de Ley Chile en Croma aún muestra la fecha
  antigua. Confirmarlo, y validar con un abogado cómo se clasifica el audio de la voz.
- Del desglose de los 44.243 entre DS1 y DS49 y de los subsidios que caducan por año no hay cifra
  pública: probablemente solo en las diapositivas de la sesión de la Cámara del 15-sep-2026.
- Falta bajar el CSV mensual del RSH (hogares por tramo y comuna, 11/2026) y la planilla oficial
  del déficit por comuna (la tabla de la nota usa el total nacional anterior a la rectificación del INE).
