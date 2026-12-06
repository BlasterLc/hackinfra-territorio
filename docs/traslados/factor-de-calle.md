# Factor de calle: notas de investigación

> Notas del 5-dic-2026, **sin revisión humana**. Resumen y parámetros en [README.md](README.md).

# Factor de calle (circuity / detour index) para estimar distancias de traslado en Santiago de Chile

Nota de método: se leyeron directamente los documentos citados (vía WebFetch/Croma). Donde el valor viene de un resumen de la herramienta y no pude verificarlo en el texto original, se indica. «Cálculo nuestro» = derivado por nosotros. No se encontró ningún estudio que publique un factor de calle medido para Santiago.

## 1. ¿Qué valores de circuity reporta la literatura para caminata, auto y transporte público?

### Takeaway
Para auto en ciudades de grilla de EE.UU. los promedios son 1,15–1,25 (hasta 1,34 según una revisión); para caminata 1,14–1,40 (EE.UU.); para ciudades europeas y para distancias cortas se reportan 1,2–1,4 (auto) y ~1,2–1,3 (peatón). Para transporte público la circuity puerta a puerta es mucho mayor (≈2,2 en EE.UU.; bus de barrio hasta 2,0 según CERTU).

### Cited Findings
**Auto / red vial**
- Newell (1980): circuity promedio de redes viales ≈ 1,2; O'Sullivan y Morrall (1996): catchments de estaciones de transporte 1,21–1,23 — citados en [Huang & Levinson 2015, J. Transport Geography 48:145–153](https://doi.org/10.1016/j.jtrangeo.2015.09.004).
- Twin Cities (EE.UU.), circuity auto: 1,15 (viajes reales en transporte público), 1,18 (viajes reales en auto), 1,16 (viajes aleatorios). En 36 áreas metropolitanas EE.UU., circuity auto va de 1,17 (Milwaukee) a 1,47 (Nueva York) — [Huang & Levinson 2015](https://conservancy.umn.edu/bitstream/handle/11299/180057/TransitCircuity.pdf?sequence=1).
- 40 ciudades de EE.UU. con OSM/OSMnx (rutas simuladas, distancia de gran círculo): circuity media de conducción entre 1,177 (Dallas) y 1,523 (Sugar Land); «las distancias de red promedio son al menos 14% y a veces más de 50% mayores que las rectas» — [Boeing (2019), «The Morphology and Circuity of Walkable and Drivable Street Networks», en The Mathematics of Urban Morphology, Birkhäuser](https://arxiv.org/pdf/1708.00836). Manhattan: conducción 1,209.
- Según la tabla de literatura de Merchán, Snoeck & Winkenbach (MIT, working paper 19-01, luego Transportation Research Part A 2020): Larson & Odoni (1981) 1,27 (grilla rectilínea); Love & Morris (1979) 1,16–1,28 urbano EE.UU. y 1,35 rural; Newell (1980) 1,20; Ehmke & Campbell (2014) 1,50 (Stuttgart); Ballou et al. (2002) 1,12–2,10 a nivel país; Giacomin & Levinson (2015) 1,34 para 51 metros de EE.UU.; Levinson & El-Geneidy (2009) 1,18 promedio en 22 ciudades de EE.UU. y 1,58 para Mpls–St Paul a ≤5 km — [Merchán et al. 2019](https://dspace.mit.edu/bitstream/1721.1/122268/1/2019_Merchan_QuanityingCircuity.pdf). Advertencia: son cifras de la tabla de revisión de ese documento (extraídas por la herramienta de lectura); no pude leer los artículos originales de Levinson & El-Geneidy ni Giacomin & Levinson, y la ficha de Giacomin & Levinson ([Environment and Planning B 42(6):1040–1053](https://conservancy.umn.edu/items/24436bd1-e2de-4721-b960-56964b2aa8b9)) no muestra números, solo que la circuity aumentó entre 1990 y 2010 en 51 metros de EE.UU.
- Boscoe, Henry & Zdeb (2012, The Professional Geographer 64(2)): razón distancia por carretera / distancia recta = 1,417 en 66.011 secciones censales de EE.UU. hacia hospitales (regresión con intercepto cero) — [PMC3835347](https://pmc.ncbi.nlm.nih.gov/articles/PMC3835347). Es escala nacional, no urbana.
- Brasil (inter-ciudades, soya): α = 1,3452 (254 pares); el mismo artículo recoge 1,35 (Novaes & Valente 2008, distribución urbana), 1,2 (Brondani et al. 2012; Sáez-Aguado 2012), 1,3 (Love, Morris & Wesolowsky 1988, grillas urbanas de Ontario) y 2 (Yamaguchi 2004) — [Gonçalves et al. 2014, Transportation Research Procedia 3:876–885](https://www.sciencedirect.com/science/article/pii/S2352146514002294). Es un contexto de carga rural/interurbana, poco transferible.
- Ciudades chinas: DI medio 1,324 en 25 ciudades — [Chen & Chen 2021, Annals of GIS](https://www.tandfonline.com/doi/full/10.1080/19475683.2021.1966503).
- DI medio por ciudad de entre ~1,2 y 2,0 (Seúl, Londres, París, Los Ángeles, Houston entre 1,2 y 1,4); promedio ~1,5 en datos empíricos — [Lee et al., arXiv:2302.06972](https://ar5iv.labs.arxiv.org/html/2302.06972).
- Europa (Francia): «detour moyen normal» urbano 15–25% (coeficiente 1,15–1,25); en periferia de la Île-de-France el detour del auto es ≈ 50% — [Héran, «Des distances à vol d'oiseau aux distances réelles»](https://carrefour.vivreenville.org/storage/app/media/publications/Etudes-de-cas/Trames-de-rue-organique/des-distances-a-vol-doiseau-aux-distances-reelles-ou-de-lorigine-des-detours.pdf).

**Caminata**
- Circuity media de caminata (EE.UU., OSM) entre 1,142 (Manhattan) y 1,405 (Sugar Land); la conducción supera a la caminata en 34 de 38 ciudades con diferencia significativa — [Boeing 2019](https://arxiv.org/pdf/1708.00836).
- Peatón en centro bien mallado ≈ 1,20; en periferia «probablemente más de 1,30» (juicio del autor, Lille) — [Héran](https://carrefour.vivreenville.org/storage/app/media/publications/Etudes-de-cas/Trames-de-rue-organique/des-distances-a-vol-doiseau-aux-distances-reelles-ou-de-lorigine-des-detours.pdf). Ciclistas medidos en Lille: 1,22 (centro), 1,24 (centro–periferia), 1,34 (periferia), 1,26 total (100 viajes).
- Besançon (hipercentro): 1,20 peatones vs 1,56 autos (Genre-Grandpierre 2001, citado por Héran, misma fuente).

**Transporte público**
- Twin Cities, circuity de transporte público (red de tránsito / distancia euclidiana): 2,19 (viajes reales de tránsito), 3,28 (viajes reales en auto), 2,98 (viajes aleatorios); en 36 metros EE.UU. de 1,74 (Filadelfia) a 3,91 (Raleigh). Los viajes cortos tienen «mucha mayor» circuity de tránsito (decae con la distancia y el tiempo) — [Huang & Levinson 2015](https://conservancy.umn.edu/bitstream/handle/11299/180057/TransitCircuity.pdf?sequence=1). Incluye caminata y esperas/transbordos según su definición de red; no es equivalente a la distancia recorrida en vehículo.
- Bus: CERTU (2005) adopta 1,5 (provisional); las líneas de desserte de barrio «pueden duplicar» la distancia a vuelo de pájaro — [Héran](https://carrefour.vivreenville.org/storage/app/media/publications/Etudes-de-cas/Trames-de-rue-organique/des-distances-a-vol-doiseau-aux-distances-reelles-ou-de-lorigine-des-detours.pdf).
- Redes de metro (varias ciudades): la tabla 2 de Šfiligoj, Peperko & Cats (2026) lista Santiago con 1,5 «infrastructural» y 5,6 «operational» (definidas con tiempo en vehículo y tiempo de espera, no distancia; el valor de San Francisco 0,9 sugiere que no es una razón de distancias pura) — [PMC12876874](https://pmc.ncbi.nlm.nih.gov/articles/PMC12876874/). No pude abrir el artículo completo (límite de uso) para confirmar la definición; no usar como factor de distancia.

**Circuity a nivel de arista (no sirve para viajes)**
- Boeing (2019, «Urban Spatial Order», Applied Network Science): circuity de aristas (suma de longitudes de arista / suma de distancias de gran círculo entre nodos adyacentes) en 100 ciudades: mínimo 1,011 (Buenos Aires), máximo 1,148 (Caracas); Lima 1,017, Bogotá 1,044, São Paulo 1,050, Ciudad de México 1,043, Río 1,055. Santiago no está en la tabla — [preprint arXiv:1808.00600](https://pdf.arxiv.org/pdf/1808.00600). Esta métrica mide sinuosidad de calles entre intersecciones, no el rodeo de un viaje origen-destino; no debe usarse como factor de calle.

### Inferences
- El rango «1,2–1,4» domina en la literatura para viajes urbanos de auto y caminata; los valores de 1,15–1,2 provienen de grillas de EE.UU. y de muestreos de puntos aleatorios sobre la red, que tienden a ser más bajos que lo que mostraría una ciudad con barreras (ríos, autopistas, cerros).
- El tránsito (≥2) no es comparable con auto/caminata: debe tratarse aparte, o no multiplicar por factor sino modelar tiempo.

### Gaps
- No pude verificar en texto original los números de Levinson & El-Geneidy (2009) y Giacomin & Levinson (2015) ni la tabla por país de Ballou et al. (2002) (no localicé un valor para Chile); solo vienen de la tabla de revisión de Merchán et al.
- Barthélemy (2011, Physics Reports) no se consultó.

## 2. ¿Existe una estimación específica para Santiago o Chile?

### Takeaway
No encontré ningún estudio publicado que mida un factor de calle (red/recta) para Santiago. Hay un uso aplicado: un estudio de accesibilidad de Santiago aplicó un factor de corrección de 1,2–1,35 para caminata, tomado de literatura brasileña; y un estudio de barrio muestra que el área caminable real es ~1/3 del área euclidiana.

### Cited Findings
- Tiznado-Aitken, Muñoz & Hurtubia (2016, ITF Discussion Paper 2016-15, Santiago): usan distancia euclidiana a paraderos, velocidad de caminata «conservadora» de 3,6 km/h y un factor de corrección de 1,2 a 1,35 «basado en cinco valores reportados por Gonçalves et al. (2014)»; además, con la Encuesta Origen-Destino de Santiago (SECTRA), el 95% de los usuarios de transporte público camina menos de 15 min hasta su paradero inicial — [hdl.handle.net/10419/173923](https://hdl.handle.net/10419/173923). Nota: Gonçalves et al. (2014) estudia distancias de carga en Brasil, no caminata urbana; el factor es una adopción por analogía, no una medición local.
- Berríos & Greene (2020, Revista 180 nº 46), tres conjuntos habitacionales del Gran Santiago: área peatonal real (con barreras y tiempos de cruce) ≈ 1/3 del área euclidiana de 20 min (radio 1.320 m a 1,1 m/s) y ≈ 44% menos que una grilla ortogonal hipotética de 120×120 m; las condiciones de cruce reducen en promedio 13% el área peatonal teórica — [SciELO](https://www.scielo.cl/scielo.php?pid=S0718-669X2020000200118&script=sci_arttext&tlng=pt). El estudio no publica una razón de distancias.
- La Encuesta Origen-Destino de Santiago 2012: caminata = 34,6% de los viajes (citado en el mismo artículo de Berríos & Greene).
- Hernández & Witter (2015, J. Public Transportation 18(4)): comparan distancias percibidas y reales a paraderos/Metro en Santiago usando distancia aérea medida en SIG; no derivan un factor — [doi:10.5038/2375-0901.18.4.2](https://doi.org/10.5038/2375-0901.18.4.2).
- Estudio UC/Cedeus sobre caminabilidad a paraderos (Diario Financiero, 2018): índices por comuna, sin razón red/recta publicada en la nota — [DF](https://www.df.cl/tendencias/tendencia/san-bernardo-y-la-pintana-son-las-comunas-menos-amigables-para-caminar).

### Inferences
- Cálculo nuestro (muy aproximado): con la tabla de Héran (tasa de desserte ≈ área alcanzable real / área euclidiana; 1/3 ≈ detour 1,4–1,45), el 1/3 de Berríos & Greene sugiere un factor ≈ 1,4 para caminata de ~1,3 km en zonas con barreras. Es un techo, porque incluye tiempos de cruce y exclusión de tramos peligrosos, no solo longitud.
- El factor 1,2–1,35 usado en un trabajo previo sobre Santiago da un precedente local citable, pero no una medición.

### Gaps
- No se hallaron: factor de calle SECTRA/MTT, análisis OSM de Santiago con circuity OD, ni la tabla de Ballou et al. para Chile. Las bases de la EOD 2012 podrían tener distancia euclidiana y Manhattan por viaje (la búsqueda sugiere variables de distancia), pero no pude confirmarlas ni abrir las bases.
- Santiago no aparece en la tabla de 100 ciudades de Boeing (2019) ni en la de Merchán et al. (que cubre São Paulo, Ciudad de México, Río, Lima, Bogotá, Quito, Boston, Denver).
- Con más tiempo, la vía más directa sería calcular el factor con OSMnx sobre una muestra de pares OD de Santiago (el shell no tiene internet; habría que hacerlo en el equipo con acceso).

## 3. ¿Cómo cambia la circuity con la longitud del viaje y entre modos?

### Takeaway
La circuity decrece con la distancia: es mayor en viajes cortos y converge a 1,1–1,3 en viajes largos; los modos activos son muy sensibles a barreras locales y los buses a la estructura de líneas.

### Cited Findings
- Fórmula ADEME/INRETS (Gallez & Hivert 1998): d = de·(1,1 + 0,3·e^(−de/20)), con de en km. Valores citados: 1,4 a 1 km, 1,3 a 8 km, 1,2 a 20 km, 1,1 sobre 90 km — [Héran](https://carrefour.vivreenville.org/storage/app/media/publications/Etudes-de-cas/Trames-de-rue-organique/des-distances-a-vol-doiseau-aux-distances-reelles-ou-de-lorigine-des-detours.pdf). Cálculo nuestro con la misma fórmula: ≈1,33 a 5 km.
- CERTU (2005): coeficiente único provisional de 1,4 para auto más allá de 1 km (misma fuente). Héran propone diferenciar por zona (centro/periferia) más que por distancia; los detours «supplémentaires» pesan más en viajes cortos.
- Los viajes cortos requieren más desvío que los largos (25 ciudades chinas, análisis funcional) — [Chen & Chen 2021](https://www.tandfonline.com/doi/full/10.1080/19475683.2021.1966503).
- DI sube fuertemente a distancias cortas y luego decae; hay excepciones: tramos muy cortos lejos del centro pueden tener DI bajo (una sola calle directa) — [Lee et al.](https://ar5iv.labs.arxiv.org/html/2302.06972). Merchán et al. encuentran relación negativa, no lineal y asintótica entre circuity y distancia, con viajes locales de media 1,16 km — [MIT WP 19-01](https://dspace.mit.edu/bitstream/1721.1/122268/1/2019_Merchan_QuanityingCircuity.pdf).
- Mpls–St Paul, ≤5 km: 1,58 (en la tabla de revisión de Merchán, ver advertencia en la sección 1). Transporte público: circuity decae con tiempo de viaje como C = 14,36·t^(−0,556) (viajes reales; R²=0,997) — [Huang & Levinson 2015](https://conservancy.umn.edu/bitstream/handle/11299/180057/TransitCircuity.pdf?sequence=1).
- Peatones vs auto: en un mismo hipercentro (Besançon) 1,20 vs 1,56 por sentidos únicos (Héran, arriba). Boeing: caminata más directa que auto en 34 de 38 ciudades, pero con excepciones (San Diego, Kansas City).

### Inferences
- Una función decreciente en la distancia es defendible; una constante única sobreestima viajes largos y subestima los < 1 km.

### Gaps
- No hay valores por banda de distancia (<1, 1–5, >5 km) medidos en una ciudad latinoamericana; los números de arriba son europeos (Francia) o de EE.UU.
- Merchán et al. publica tablas por ciudad (São Paulo, etc.) cuya definición no pude interpretar con seguridad (valores de 2,0–3,4 por segmentos de 1 km²), por lo que no las uso.

## 4. Recomendación de parámetros para Santiago (síntesis nuestra, no medición local)

### Takeaway
Valor por defecto: **1,3** (rango plausible 1,2–1,5). Es consistente con 1,2–1,35 usado previamente en Santiago para caminata, con el mediano ~1,3 de la literatura urbana (China 1,324, Brasil urbano 1,35, ADEME 1,3 a 8 km) y por encima del 1,15–1,2 de grillas de EE.UU., apropiado para una ciudad con barreras (río Mapocho, autopistas, cerros).

### Cited Findings
Ver secciones 1–3 para cada fuente. Tabla propuesta (cálculo nuestro / juicio, ancla indicada):

| Modo | <1 km | 1–5 km | >5 km | Rango | Ancla |
|---|---|---|---|---|---|
| Caminata (acceso a paradero, Metro, escuela, CESFAM) | 1,35 | 1,30 | 1,30 (poco relevante) | 1,2–1,5 | Tiznado-Aitken et al. 2016 (1,2–1,35, Santiago); Héran (centro 1,2, periferia >1,3); Berríos & Greene (≈1,4 techo, cálculo nuestro) |
| Auto | 1,40 | 1,33 | 1,25–1,30 | 1,2–1,5 | Fórmula ADEME (1,4 / 1,33 / 1,3 a 8 km); Boeing 1,18–1,52 |
| Bus (distancia en vehículo) | — | 1,5 | 1,4 | 1,3–2,0 | CERTU 1,5; Héran (hasta 2,0 en líneas de barrio) |
| Metro | — | sin fuente | sin fuente | — | Sin fuente; se sugiere usar 1,3 como supuesto provisional o, mejor, la distancia real entre estaciones |

### Inferences
- Para «hogar–destino» con un solo factor: 1,3 para todo viaje a pie y auto; sensibilidad ±0,1 (1,2–1,4) cubre la mayoría de las fuentes. Error esperable: ≈ ±15% en distancia individual, mayor en viajes con barreras (>+40%).
- Si se divide por velocidad, la incertidumbre del factor se suma a la de la velocidad (p. ej., 3,6 km/h en Tiznado-Aitken, 1,1 m/s ≈ 4,0 km/h en Berríos & Greene con Conaset 2012); debe declararse en la app como estimación.
- Para transporte público conviene no usar el factor de circuity puerta a puerta (≈2,2 en EE.UU.) sino sumar tramos: caminata (×1,3) + espera + trayecto de bus (×1,5) + caminata.

### Gaps
- Ningún valor de esta tabla fue medido en Santiago; la banda de 1,3 es una síntesis. Validación recomendada: calcular el factor con OSMnx/Valhalla sobre ~1.000 pares OD de Santiago (por modo y banda de distancia) o con la EOD 2012 si trae distancia euclidiana y de ruta.
