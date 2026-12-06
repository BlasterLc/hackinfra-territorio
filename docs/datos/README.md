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
| [cifras.csv](cifras.csv) | Todas las cifras en una tabla, para la app o las láminas |
| [comunas-rm.csv](comunas-rm.csv) | Tabla por comuna generada por `calculos.py` |
| [ds19-rm-desde-2023.csv](ds19-rm-desde-2023.csv) | Proyectos DS19 de la RM declarados desde 2023 (capa Minvu) |
| [ds49-rm-desde-2023.csv](ds49-rm-desde-2023.csv) | Proyectos DS49 de la RM declarados desde 2023 (capa Minvu) |
| [campamentos-rm-2026.csv](campamentos-rm-2026.csv) | Campamentos de la RM, catastro Minvu 2026 |
| [calculos.py](calculos.py) | Recalcula las estimaciones con la UF del día |

El guion y las cifras clave del pitch están en [../pitch.md](../pitch.md).

## Pendientes

- DS19 ya está regenerado con ubicación y verificado (`ds19-rm-proyectos.*`, `proyectos_ds19.py`).
  Falta hacer lo mismo con DS49 y campamentos: se transcribieron desde consultas.
- La cifra de 44.243 quedó confirmada en la nota de la Cámara del 15-sep-2026.
- Pedir a una municipalidad cifras de atención en su oficina de vivienda (no hay datos públicos).
- Confirmar si la Ley 21.719 de datos personales ya rige y qué exige para nuestra app.

## Proyectos DS19 con ubicación

| Archivo | Qué es |
|---|---|
| [ds19-rm-proyectos-capa.csv](ds19-rm-proyectos-capa.csv) | Copia cruda de la capa del Minvu: 111 proyectos de la RM declarados desde 2023 o con obra sin terminar |
| [ds19-rm-proyectos.geojson](ds19-rm-proyectos.geojson) | Los mismos, limpios, para el mapa (lon y lat en WGS84) |
| [ds19-rm-proyectos.csv](ds19-rm-proyectos.csv) | Igual que el GeoJSON, en tabla |
| [proyectos_ds19.py](proyectos_ds19.py) | Limpia y genera los dos anteriores |

Verificado el 5-dic contra el servidor: 111 proyectos únicos, 26.368 viviendas; 82 proyectos y
18.320 viviendas declarados desde 2023. Cuidado: `agno_inicio` y `agno_termino` valen 0 en obras
sin inicio, y el tipo de vivienda viene como «Casa» y «Casas».
