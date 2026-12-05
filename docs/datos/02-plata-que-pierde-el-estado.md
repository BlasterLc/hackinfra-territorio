# La plata que el Estado compromete y no llega a ser vivienda

Recalcular con `python3 docs/datos/calculos.py` si cambia la UF o algún supuesto.

## Insumos

| Insumo | Valor | Tipo | Fuente |
|---|---|---|---|
| Subsidios sin aplicar 2021-2026 (DS1 y DS49) | 44.243 | Dato | Cámara ([1](https://www.camara.cl/cms/?p=99441)) |
| Subsidio promedio DS1 tramo 1 | 600 UF | Dato | ChileAtiende ([2](https://chileatiende.gob.cl/fichas/19094/1/pdf)) |
| Subsidio promedio DS1 tramo 2 | 450 UF | Dato | ChileAtiende ([3](https://www.chileatiende.gob.cl/fichas/ver/5172)) |
| Subsidio promedio DS1 tramo 3 | 270 UF | Dato | ChileAtiende ([4](https://www.chileatiende.gob.cl/fichas/5436-d-s-1-tramo-3-subsidio-habitacional-para-comprar-una-vivienda-de-hasta-2-200-uf)) |
| Vivienda DS49 (compra) | hasta 950 UF | Dato | ChileAtiende ([5](https://chileatiende.gob.cl/fichas/37960)) |
| UF al 5-dic-2026 | $41.474 | Dato | uf-hoy.com ([6](https://www.uf-hoy.com/valor-uf-diciembre-2026.html)); en la app usar mindicador.cl |
| Dólar observado (4-nov-2026) | ~$980 | Dato aproximado | Banco Central vía Rankia ([7](https://www.rankia.cl/noticias/fiscalidad/7537698-valor-uf-hoy-4-noviembre-2026-41-268-88)) |
| **Subsidio promedio de un subsidio sin aplicar** | **400 UF** | **Supuesto nuestro** | Punto medio entre los promedios DS1; el DS49 es mayor, así que es conservador |

## Resultados (estimación)

| Escenario | UF | Pesos | Dólares |
|---|---|---|---|
| Bajo (270 UF promedio) | 11,9 millones | $495 mil millones | ~US$506 millones |
| **Central (400 UF)** | **17,7 millones** | **$734 mil millones** | **~US$750 millones** |
| Alto (600 UF) | 26,5 millones | $1,1 billones | ~US$1.120 millones |

Cómo decirlo: «Estimamos que hay unos **$734 mil millones** en subsidios ya otorgados que no
se han convertido en vivienda, suponiendo 400 UF por subsidio».

Ojo: la plata de un subsidio sin aplicar no se «pierde» como gasto; queda comprometida y
no se convierte en vivienda, y si el certificado vence la familia pierde el beneficio.
Decir «beneficio comprometido que no llega a ser casa», no «plata botada».

## Escenarios de impacto de la herramienta (estimación)

| Si ayudamos a aplicar… | Familias | Valor que llega a vivienda (400 UF) |
|---|---|---|
| 5% de los sin aplicar | 2.212 | ~$37 mil millones |
| 10% de los sin aplicar | 4.424 | ~$73 mil millones |

Base para que sea creíble: en el experimento de Celhay y Selman, una asistencia en línea subió
el uso del subsidio de arriendo **31%** respecto del control
([8](https://www.dipres.gob.cl/597/articles-341576_informe_final.pdf)). Era otro subsidio
(arriendo, no compra): decirlo.

## Lo que pierde la familia mientras no aplica

- En la RM, un hogar arrendatario paga en promedio **$426.178 al mes**
  ([9](https://www.emol.com/noticias/Economia/2026/07/10/1205306/arrendatarios-rm-subsidio.html)),
  unos **$5,1 millones al año** (cálculo).
- El subsidio equivale a un patrimonio de **$11 a $25 millones** (270 a 600 UF) y la vivienda,
  de **$45 a $91 millones** (1.100 a 2.200 UF) (cálculo).

## Por qué cada subsidio importa más en 2026

Los subsidios bajan 15,9% y el presupuesto cerca de 30% en UF
([10](https://www.df.cl/empresas/construccion/existe-una-profunda-preocupacion-caida-en-la-entrega-de-los-principales)).
Con menos recursos, cada subsidio que no se aplica es una familia menos atendida.
