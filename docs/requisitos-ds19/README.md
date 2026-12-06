# Requisitos del DS19 con su fuente

Investigación del 5-dic-2026 sobre qué exige el DS19 (Programa de Integración Social y
Territorial) a una familia. Sirve para la lista «según lo que ingresaste: se cumple / no se
cumple / falta dato» del diseño. **Nunca un veredicto global de «calificas».**

| Archivo | Qué es |
|---|---|
| [norma.md](norma.md) | El decreto y sus modificaciones, regla por regla, con artículo y URL |
| [operacion-2026.md](operacion-2026.md) | Cómo funciona hoy en la RM: llamados, cupos, topes, Minvu Conecta |
| [../datos/ds19-rm-proyectos.geojson](../datos/ds19-rm-proyectos.geojson) | Los 111 proyectos de la RM con ubicación (ver [datos/README](../datos/README.md)) |

## Lo más importante

1. **Una familia vulnerable sin subsidio no puede postular directo a un DS19 en la RM.** En los
   proyectos seleccionados entre 2022 y 2025, los cupos de vulnerables son para quienes ya
   tienen un DS49 individual o un DS1 Tramo 1 sin aplicar. Se asignan por llamados de la Seremi
   RM, con ClaveÚnica y una nómina por puntaje (Res. 513/2023). La ficha debe decirlo.
2. **La app no calcula puntaje.** Las reglas cambiaron dentro de 2026 (el peso de la residencia
   en la comuna bajó de 40% a 15%; Res. 993 del 06-07-2026).
3. **Llamados 2026:** el 1.º (Res. Ex. 669 Seremi RM, 14-05-2026) tuvo 456 cupos; la Res. 1091 es
   su nómina (2.766 inscritos, 476 seleccionados). El 2.º (Res. Ex. 1635, 03-11-2026) inscribió
   del 13 al 23 de noviembre, con 439 cupos; su nómina no estaba publicada al 5-dic.

## Requisitos de la familia (DS19 vigente)

Texto consolidado: Ley Chile idNorma 1092547, versión del 20-dic-2025.

| Requisito | Qué pide la ficha | Regla | Artículo |
|---|---|---|---|
| Vulnerable | Hasta 50% del Registro Social de Hogares | Dato | art. 2 c |
| Sectores medios | Más de 50% y hasta 90% del RSH | Dato | art. 2 d |
| Núcleo familiar | Mínimo 2 personas, salvo 60 años o más y Registro Nacional de la Discapacidad | Dato | arts. 16 y 19 |
| Documento | Cédula de identidad, o cédula de extranjero con permanencia definitiva, de todo el núcleo | Dato | art. 17 a |
| Impedimentos | No cumplir los casos del art. 17 b (3 numerales, 9 excepciones); ver [norma.md](norma.md) | Dato | art. 17 b |
| Ahorro, sectores medios | 50 UF, o 100 UF si el precio supera 1.400 UF (zona a) o 1.500 UF (zonas b, c, d) | Dato | art. 3 b |
| Ahorro, vulnerables | El que fije el llamado de origen | Dato | art. 3 a |
| Plazo para cobrar | 27 meses desde la recepción municipal, más 180 días de prórroga | Dato | art. 29 |
| Residencia obligatoria | 20 años (vulnerables) o 10 años (sectores medios) | Dato | art. 30 |

No existen en el DS19 una edad mínima, nacionalidad o años de residencia más allá de la cédula,
ni crédito preaprobado como requisito de postulación. El folleto de Minvu de mayo de 2026 para
el tramo medio sin subsidio agrega: 18 años o más, no haber aplicado un subsidio antes, y ahorro
de 40 UF (DS1 tramo 2) o 80 UF (DS1 tramo 3). Eso es del DS1, no del DS19; la ficha debe separar
ambos programas.

## Montos y precios (RM)

| Concepto | DS19 base | Llamado de proyectos 2026 (Res. Ex. 700, 06-05-2026, Gran Santiago) |
|---|---|---|
| Precio máximo | 2.200 UF (art. 7 a i) | Vulnerables hasta 1.600 UF; intermedio 1.700 a 1.900 UF; sectores medios más de 1.900 a 3.000 UF |
| Subsidio vulnerables | Hasta 800 UF para vivienda de hasta 1.100 UF (art. 3 a) | Hasta 1.300 UF |
| Subsidio sectores medios | 850 − 0,375×P, tope 400 y mínimo 250 UF (art. 3 b) | Intermedio: 487,5 UF fijos; medios: mínimo 350 UF |
| Bono de integración | Vulnerables hasta 250 UF; sectores medios 100, 150 o 200 UF (art. 4) | 200 a 300 UF |
| Bono de captación | Hasta 150 UF (art. 5) | Hasta 250 UF |
| Reserva | 25% a 40% para vulnerables en comunas de 40.000 habitantes o más (art. 7 b) | — |

Los de la derecha vienen de páginas de Minvu, no del texto oficial de la resolución: **mapear cada
proyecto al llamado que lo seleccionó antes de mostrar un monto**. Los topes de ingreso del llamado
2026 para quienes están sobre el 90% del RSH (Zona 2) son $2.240.777 / $3.041.055 / $3.361.166 /
$3.681.277 para 1 / 2 / 3 / 4 o más personas.

## Cuidado antes de usar

- Las tablas de los arts. 3, 4 y 5 salen vacías en Ley Chile. Las cifras vienen del PDF consolidado
  de Minvu de julio de 2020, mal maquetado: **algunas celdas son inferencias** (sobre todo el bono
  de captación y las zonas b, c y d). Verificarlas contra el PDF oficial.
- El transitorio de +100 UF para sectores medios (DS 15/2024 y DS 9/2025) quedó restringido a
  escrituras hasta el 31-dic-2025: está vencido.
- **Minvu Conecta y DS19:** la Res. Ex. 1.824 (vigente desde el 18-12-2025) exige inscribirse en
  Minvu Conecta para cualquier programa Minvu (art. 3.4) y prioriza a quienes tienen subsidio sin
  aplicar (art. 5.1 e), pero para DS19 rige directo solo en proyectos sobre suelo Serviu, fiscal o
  público (art. 8). Los llamados DS19 de 2026 de la Seremi RM no la citan. Y el art. 11.2
  (renunciar al subsidio sin aplicar antes de asignar la vivienda) **no debe mostrarse como regla
  DS19** sin confirmarlo con el Serviu. Esto corrige el «aviso de prioridad» del diseño.
- Contraloría (dictámenes E171700/2025 y E626/2025): no se paga el subsidio si se compra otro
  inmueble entre la postulación y la escritura, ni si el matrimonio es con un propietario que
  tiene subsidio (DS1 y DS19). Solo se leyeron el asunto y los descriptores del primero.

## No encontrado

- El umbral de RSH de «familia vulnerable» en el llamado vigente y la lista de comunas del
  «Gran Santiago» para los topes.
- Qué cambiaron el DS 83/2016, 22/2017, 28/2017 y 15/2019 (no se leyeron).
- Las comunas o zonas del art. 7 c (resoluciones 1.219/2020, 466/2021 y 1.414/2021).
- Los requisitos de DS1 tramos 2 y 3 y de DS49 (otros decretos), y el texto de la Res. Ex. 700.
- Ley 19.628/21.719: ver la nota institucional (rama de datos de Croma).
