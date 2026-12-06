# Subsidios otorgados y pagados, déficit Censo 2024 y RSH (vía Croma)

> Notas del 5-dic-2026, **sin revisión humana**. Resumen en el [README](README.md).

# Subsidios habitacionales, déficit cuantitativo (Censo 2024) y Registro Social de Hogares por comuna, RM (datos al 5-dic-2026)

Estado: parcial. Cubierto: brecha 1 (solo cifra agregada), brecha 2 (por región y programa; NO por comuna), brecha 3 (completa para las 52 comunas RM), RSH (URLs y estructura; tabla comunal RM no extraída). Pendientes al final de cada sección.

## 1. Desglose de los 44.243 subsidios sin aplicar (DS1 y DS49, 2021-2026) y subsidios que caducan por año

### Takeaway
La única fuente oficial hallada es la nota de la Cámara: confirma 44.243 subsidios individuales regulares sin aplicar 2021-2026 entre DS49 y DS1, con la RM en primer lugar, luego Valparaíso y Biobío. No se halló el desglose DS1/DS49 ni por región/comuna con cifras, ni una cifra oficial de subsidios que caducan por año.

### Cited Findings
- La presentación de Minvu (Carlos Huidobro, jefe División de Política Habitacional) informó 44.243 subsidios individuales regulares sin aplicar entre 2021 y 2026, distribuidos entre DS49 y DS1; la RM concentra la cifra más alta, seguida por Valparaíso y Biobío. Publicado 15-sep-2026. Herramienta: Croma extract_markdown — [Cámara de Diputados](https://www.camara.cl/cms/?p=99441)
- Misma nota: DS49 registra 68% de subsidios aplicados o con viviendas terminadas 2012-2026, 16% en construcción y 15% sin aplicación o sin inicio. — [Cámara](https://www.camara.cl/cms/?p=99441)
- Misma nota: DS27 (mejoramiento): 54.342 subsidios pendientes de ejecución, 40.804 en desarrollo, 10.279 concluidos. Demanda habitacional >1,7 millones de requerimientos; déficit cualitativo >900 mil. — [Cámara](https://www.camara.cl/cms/?p=99441)
- La comisión acordó volver a invitar al ministerio para más detalle, lo que sugiere que el desglose aún no es público. — [Cámara](https://www.camara.cl/cms/?p=99441)

### Inferences
- El desglose probablemente está en las diapositivas (PPT) de la sesión de la Comisión de Vivienda, no en la nota de prensa. Sería la vía para pedirlo (sitio de la Cámara, sesión del 15-sep-2026, o solicitud de transparencia a Minvu). No verificado.

### Gaps
- Desglose DS1 vs DS49, por región y por comuna: no encontrado. Intentado: extract_markdown de la nota de la Cámara (solo texto, sin tabla ni enlace a PPT visible). No se intentó aún buscar el PDF/PPT de la sesión ni transparencia.
- Subsidios que caducan/vencen por año: no encontrado. Pendiente: búsqueda dirigida ("subsidios caducados" Minvu, respuestas a oficios, Cuenta Pública, informes DIPRES). No se ejecutó búsqueda específica en esta pasada.

## 2. Subsidios otorgados y pagados por programa y comuna

### Takeaway
Minvu publica planillas Excel (otorgados a oct-2026 y pagados a dic-2025) con serie 1990-presente por programa y por región (hoja RM incluida), pero NO por comuna. Para comuna habría que usar las capas geoide.minvu.cl (DS19, DS49, DS10, DS27), cuyos campos no se inspeccionaron.

### Cited Findings
**Archivos y URLs**
- Otorgados 1990-oct 2026, "Publicado el 31-10-2026", fuente "reporte mensual Metas Subsidios Asignados DPH a DIFIN"; hojas: Ingreso de Datos 2026, una hoja por región (AP, TA, AN, CO, AT, VA, RM, OH, MA, ÑU, BI, AR, LR, LL, AY, MG), total país, año y región. Sin hoja por comuna. Croma extract_markdown scope=full: https://www.minvu.gob.cl/wp-content/uploads/2019/07/SU-Otorgados-1990-a-Octubre-2026.xlsx
- Pagados 1990-dic 2025 (único Excel de la página, 900 Kb). Hojas análogas. Croma extract_markdown scope=full: https://www.minvu.gob.cl/wp-content/uploads/2019/07/SU-Pagados-1990-a-Diciembre-2025.xlsx (enlace hallado en [Minvu Subsidios](https://www.minvu.gob.cl/subsidios/))
- Nota de la planilla: las UF pueden incluir incrementos de subsidios otorgados en años anteriores.
- Advertencia: en la hoja RM la fila de totales está rotulada "Total País" (resto de plantilla), pero los valores son de la RM (p. ej. DS49 2026 = 3.362 coincide con la columna Metropolitana de la hoja de ingreso).

**Tabla A. Subsidios OTORGADOS, Región Metropolitana, unidades por año** (hoja RM de SU-Otorgados-1990-a-Octubre-2026.xlsx; 2026 = enero a octubre)

| Programa | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 (oct) |
|---|---|---|---|---|---|---|---|---|---|---|
| DS19 Integración Social y Territorial | 5.635 | 6.127 | 8.113 | 6.824 | 8.243 | 12.365 | 5.371 | 11.521 | 6.887 | 0 |
| DS49 FSEV | 6.696 | 5.671 | 4.010 | 4.043 | 10.499 | 11.484 | 10.947 | 10.068 | 3.752 | 3.362 |
| DS1 Tramos 1, 2 y 3 | 8.498 | 7.478 | 7.012 | 7.927 | 5.201 | 6.334 | 5.120 | 7.103 | 4.240 | 2.132 |
| DS1 Llamado Arriendo | 0 | 0 | 0 | 0 | 0 | 274 | 280 | 772 | 425 | 0 |
| DS52 Arriendo | 2.644 | 2.616 | 2.562 | 3.423 | 4.061 | 4.318 | 7.185 | 4.451 | 4.677 | 533 |
| DS120 Leasing | 702 | 918 | 1.106 | 1.050 | 1.652 | 1.783 | 1.307 | 960 | 1.478 | 1.739 |
| DS27 Mejoramiento | 0 | 0 | 2.246 | 23.200 | 15.445 | 13.873 | 14.489 | 14.848 | 11.446 | 317 |
| DS255 PPPF | 47.195 | 37.576 | 29.763 | 8.429 | 11.043 | 4.280 | 3.428 | 2.707 | 0 | 0 |
| Total regular RM (sin FET) | 71.588 | 61.038 | 55.099 | 55.190 | 56.331 | 55.070 | 48.226 | 53.486 | 32.958 | 8.083 |

(El bloque con reconstrucción/FET suma además 2020: 2.619 DS19 FET, 4.042 PPPF FET, 279 DS27 FET, 24.264 arriendo SARS-CoV-2; 2021: 5.456 PPPF FET, 13.887 DS27 FET, 27.387 arriendo FET.)
DS49 RM acumulado 2012-oct 2026: 111.134. DS19 RM acumulado: 78.454 (2017-2025; DS19 con 0 en 2026).

**Tabla B. Subsidios OTORGADOS 2026 (ene-oct) por región, unidades** (hoja de ingreso)

| Región | DS49 | DS1 T1-3 | Leasing DS120 | DS52 | DS27 | Total regular |
|---|---|---|---|---|---|---|
| Arica y Parinacota | 16 | 139 | 0 | 25 | 0 | 180 |
| Tarapacá | 18 | 181 | 2 | 214 | 0 | 415 |
| Antofagasta | 4 | 577 | 1 | 1 | 0 | 583 |
| Atacama | 292 | 145 | 5 | 22 | 2 | 466 |
| Coquimbo | 369 | 330 | 75 | 48 | 0 | 823 |
| Valparaíso | 640 | 1.031 | 104 | 35 | 151 | 1.961 |
| O'Higgins | 197 | 335 | 140 | 57 | 1 | 730 |
| Maule | 2.442 | 613 | 297 | 142 | 87 | 3.663 |
| Ñuble | 548 | 222 | 19 | 29 | 0 | 1.404 |
| Biobío | 2.714 | 868 | 112 | 665 | 73 | 4.432 |
| La Araucanía | 423 | 419 | 41 | 109 | 204 | 2.097 |
| Los Ríos | 30 | 128 | 1 | 39 | 0 | 220 |
| Los Lagos | 211 | 371 | 90 | 18 | 350 | 1.170 |
| Aysén | 103 | 52 | 0 | 17 | 1 | 174 |
| Magallanes | 10 | 127 | 0 | 21 | 0 | 225 |
| Metropolitana | 3.362 | 2.132 | 1.739 | 533 | 317 | 8.083 |
| Total país | 11.379 | 7.670 | 2.626 | 1.975 | 1.186 | 26.626 |

**Tabla C. Subsidios PAGADOS, Región Metropolitana, unidades por año** (hoja RM de SU-Pagados-1990-a-Diciembre-2025.xlsx; algunos valores con decimales en la fuente)

| Programa | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|---|
| DS19 Integración Social y Territorial | 0 | 0 | 391 | 2.030 | 2.286 | 2.310 | 2.103 | 2.718 | 2.610 | 3.166 |
| DS49 FSEV | 3.584 | 3.637 | 3.514 | 6.031 | 6.351 | 6.237,5 | 3.403 | 3.301 | 4.797 | 3.666,3 |
| DS1 Sistema Integrado | 7.805 | 6.635 | 6.757 | 5.014 | 3.021 | 3.122 | 3.495 | 3.475 | 3.391 | 4.166 |
| DS27 Mejoramiento | 0 | 0 | 0 | 0 | 485 | 8.670 | 14.916 | 20.625 | 16.507 | 16.468 |
| DS255 PPPF | 33.463 | 37.194 | 46.868 | 41.684 | 29.547 | 27.063 | 8.285 | 9.143 | 4.998 | 2.400 |
| Total RM (incluye otros) | 45.321 | 49.615 | 60.754 | 55.436 | 41.780 | 47.630 | 32.637 | 39.875 | 33.397 | 30.022 |

Acumulados RM pagados 1990-2025: DS19 17.614; DS49 55.124; DS1 84.793; DS27 77.671.
Total país pagados DS19: 2018 2.308; 2019 11.378; 2020 12.147; 2021 13.753; 2022 12.339; 2023 12.893; 2024 14.072; 2025 13.213 (acum. 92.103). Total país otorgados DS19 acum.: 297.316.

**Servicios ArcGIS geoide.minvu.cl** (Croma extract_markdown): https://geoide.minvu.cl/server/rest/services/Subsidios?f=pjson lista (ArcGIS Server 10.91, sin subcarpetas) los servicios FeatureServer y MapServer: Subsidios/Subsidio_DS_27, Subsidios/Subsidios_DS10, Subsidios/Subsidios_DS19, Subsidios/Subsidios_DS49. Ejemplo de consulta a probar: .../Subsidios/Subsidios_DS19/MapServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json (no ejecutada).

### Inferences
- Para comparar comunas DS19 en la RM, los datos por comuna deben salir de las capas geoide DS19/DS49 (si traen campo comuna y año), agregando con GROUP BY (outStatistics) o paginando. No verificado.
- La razón otorgados/pagados DS19 RM (otorgados 2017-2025: 67.095 vs pagados 2018-2025: 17.614) sugiere fuerte rezago de pago; cifras de distinta naturaleza (otorgados incluyen todo el ciclo, pagados son cobros efectivos), no comparable 1 a 1.

### Gaps
- Otorgados y pagados por comuna: no encontrado en Excel Minvu (solo región). Pendiente: inspeccionar campos de capas geoide DS19/DS49 (no se consultó /MapServer/0?f=json ni query).
- No se consultó Observatorio Urbano Minvu ni datos.gob.cl.
- Pagados 2026: la planilla publicada llega a dic-2025.

## 3. Déficit habitacional cuantitativo por comuna, Censo 2024 (52 comunas RM)

### Takeaway
Dato completo y oficial para las 52 comunas RM, con 4 componentes, total de hogares y % (Minvu, Centro de Estudios de Ciudad y Territorio, Publicación 387, octubre 2025). Cifras de esa versión usan el total nacional 491.804; INE rectificó el 4-dic-2025 a 491.904 (diferencias de unos pocos casos en algunas comunas).

### Cited Findings
- Total país 491.904 requerimientos (7,5% de hogares), componentes: irrecuperables 72.642; allegados 188.355; núcleos allegados hacinados 103.749; hacinadas no ampliables 127.158. RM: 238.934 (48,6% país; 9,2% de hogares RM). — [Centro de Estudios, Déficit Censo 2024](https://centrodeestudios.minvu.gob.cl/deficit-habitacional-censo-2024/)
- Versión oct-2025 (491.804; RM 238.878) del documento "Déficit Habitacional Cuantitativo Censo 2024. Resultados comunales y comparación con 2017 y 2002", Tabla 11. Copia leída con Croma extract_markdown: [PDF copia en factchecking.cl](https://factchecking.cl/wp-content/uploads/2025/11/D%C3%A9ficit-habitacional-censo.pdf). Fuente de la tabla: Centro de Estudios de Ciudad y Territorio, Minvu.
- Registro oficial: ficha en [Centro de Estudios, Publicaciones](https://centrodeestudios.minvu.gob.cl/publicacion/) (14-10-2025) y planilla "Déficit Habitacional Cuantitativo Censos 2024, 2017 y 2002, por comuna y componente" (03-10-2025) en [repositorio Demanda y Déficit](https://centrodeestudios.minvu.gob.cl/repositorio/categoria/demanda-y-deficit-habitacional/). URL directa del Excel: no obtenida.
- Metodología: 4 componentes; hacinamiento = 2,5 o más personas por dormitorio (o sin dormitorios y 2+ personas). 2002 y 2024 comparables con metodología completa; 2017 solo abreviada (no incluyó tenencia ni estado civil). — mismo PDF.
- Visor interactivo comuna/manzana censal: [visor Minvu](https://centrodeestudios.minvu.gob.cl/visor-interactivo-sobre-deficit-habitacional-a-nivel-de-comuna-manzana-censal/). Serie por comuna también en [Observatorio Público](https://observatoriopublico.cl/indicador/deficit_habitacional/) (agregador, usa cifras corregidas 491.904).

**Tabla D. Déficit cuantitativo Censo 2024, comunas RM** (Tabla 11 del PDF oct-2025; Irrec.=viviendas irrecuperables; Alleg.=hogares allegados; Núc.hac.=núcleos allegados hacinados; Hac.no amp.=viviendas hacinadas no ampliables)

| Comuna | Irrec. | Alleg. | Núc.hac. | Hac.no amp. | Total déficit | Total hogares | % hogares |
|---|---|---|---|---|---|---|---|
| Santiago | 708 | 6.672 | 3.077 | 15.510 | 25.967 | 206.458 | 12,6% |
| Cerrillos | 331 | 991 | 715 | 633 | 2.670 | 28.186 | 9,5% |
| Cerro Navia | 323 | 3.332 | 1.464 | 1.209 | 6.328 | 41.864 | 15,1% |
| Conchalí | 230 | 3.756 | 1.275 | 1.217 | 6.478 | 40.727 | 15,9% |
| El Bosque | 342 | 2.816 | 1.511 | 1.140 | 5.809 | 50.233 | 11,6% |
| Estación Central | 279 | 2.705 | 2.274 | 7.090 | 12.348 | 67.722 | 18,2% |
| Huechuraba | 334 | 2.255 | 689 | 429 | 3.707 | 31.965 | 11,6% |
| Independencia | 163 | 1.600 | 1.163 | 4.576 | 7.502 | 45.411 | 16,5% |
| La Cisterna | 160 | 1.243 | 630 | 1.359 | 3.392 | 38.042 | 8,9% |
| La Florida | 818 | 5.077 | 1.962 | 2.543 | 10.400 | 133.631 | 7,8% |
| La Granja | 132 | 1.687 | 1.081 | 959 | 3.859 | 37.118 | 10,4% |
| La Pintana | 286 | 3.221 | 1.945 | 1.341 | 6.793 | 53.951 | 12,6% |
| La Reina | 100 | 860 | 235 | 243 | 1.438 | 30.574 | 4,7% |
| Las Condes | 134 | 2.228 | 504 | 1.072 | 3.938 | 116.176 | 3,4% |
| Lo Barnechea | 190 | 776 | 317 | 300 | 1.583 | 32.458 | 4,9% |
| Lo Espejo | 116 | 2.371 | 1.010 | 679 | 4.176 | 27.387 | 15,2% |
| Lo Prado | 184 | 2.018 | 880 | 1.157 | 4.239 | 31.862 | 13,3% |
| Macul | 187 | 1.852 | 716 | 1.105 | 3.860 | 47.555 | 8,1% |
| Maipú | 1.100 | 5.097 | 2.560 | 1.967 | 10.724 | 167.383 | 6,4% |
| Ñuñoa | 135 | 2.565 | 466 | 1.749 | 4.915 | 108.555 | 4,5% |
| Pedro Aguirre Cerda | 144 | 2.612 | 967 | 802 | 4.525 | 32.328 | 14,0% |
| Peñalolén | 419 | 3.436 | 1.696 | 1.511 | 7.062 | 76.078 | 9,3% |
| Providencia | 76 | 1.917 | 127 | 837 | 2.957 | 69.157 | 4,3% |
| Pudahuel | 410 | 3.859 | 1.742 | 1.283 | 7.294 | 74.144 | 9,8% |
| Quilicura | 423 | 2.028 | 1.338 | 1.488 | 5.277 | 65.059 | 8,1% |
| Quinta Normal | 367 | 2.559 | 1.167 | 2.429 | 6.522 | 45.700 | 14,3% |
| Recoleta | 501 | 3.508 | 1.608 | 3.521 | 9.138 | 55.579 | 16,4% |
| Renca | 249 | 2.562 | 1.424 | 1.158 | 5.393 | 46.397 | 11,6% |
| San Joaquín | 162 | 1.899 | 861 | 1.078 | 4.000 | 33.461 | 12,0% |
| San Miguel | 104 | 1.758 | 844 | 2.487 | 5.193 | 60.243 | 8,6% |
| San Ramón | 319 | 3.166 | 845 | 530 | 4.860 | 24.963 | 19,5% |
| Vitacura | 16 | 344 | 51 | 233 | 644 | 31.114 | 2,1% |
| Puente Alto | 1.251 | 4.848 | 3.459 | 2.917 | 12.475 | 182.855 | 6,8% |
| Pirque | 125 | 265 | 142 | 63 | 595 | 9.183 | 6,5% |
| San José de Maipo | 124 | 156 | 71 | 59 | 410 | 6.368 | 6,4% |
| Colina | 464 | 975 | 962 | 876 | 3.277 | 50.926 | 6,4% |
| Lampa | 650 | 818 | 872 | 635 | 2.975 | 45.445 | 6,5% |
| Tiltil | 77 | 154 | 106 | 55 | 392 | 6.585 | 6,0% |
| San Bernardo | 877 | 3.538 | 2.339 | 2.168 | 8.922 | 98.580 | 9,1% |
| Buin | 335 | 949 | 594 | 355 | 2.233 | 37.620 | 5,9% |
| Calera de Tango | 73 | 169 | 126 | 89 | 457 | 7.852 | 5,8% |
| Paine | 466 | 824 | 458 | 391 | 2.139 | 25.871 | 8,3% |
| Melipilla | 474 | 1.204 | 832 | 705 | 3.215 | 46.457 | 6,9% |
| Alhué | 13 | 66 | 31 | 54 | 164 | 2.770 | 5,9% |
| Curacaví | 124 | 246 | 174 | 115 | 659 | 12.001 | 5,5% |
| María Pinto | 84 | 78 | 66 | 37 | 265 | 5.247 | 5,1% |
| San Pedro | 60 | 74 | 71 | 82 | 287 | 3.973 | 7,2% |
| Talagante | 359 | 663 | 511 | 293 | 1.826 | 24.425 | 7,5% |
| El Monte | 88 | 230 | 265 | 185 | 768 | 12.141 | 6,3% |
| Isla de Maipo | 98 | 323 | 236 | 140 | 797 | 12.989 | 6,1% |
| Padre Hurtado | 131 | 820 | 432 | 341 | 1.724 | 26.139 | 6,6% |
| Peñaflor | 275 | 921 | 658 | 453 | 2.307 | 30.713 | 7,5% |
| Total RM | 15.590 | 100.091 | 49.549 | 73.648 | 238.878 | 2.599.621 | 9,2% |

Nota de discrepancia: la versión rectificada (INE, 4-dic-2025) difiere levemente en algunas comunas; por ejemplo Observatorio Público muestra Santiago 25.968, Puente Alto 12.480, Estación Central 12.348, Maipú 10.724, La Florida 10.406, Recoleta 9.140, San Bernardo 8.922, Independencia 7.502, Pudahuel 7.301, Peñalolén 7.063, La Pintana 6.796 (vs 12.475, 10.400, 9.138, 7.294, 7.062, 6.793 en la tabla de arriba). Para cifras finales conviene la planilla oficial corregida; la tabla D es la versión de oct-2025.

- Foco para el producto: relativamente más alto en San Ramón, Estación Central, Independencia, Recoleta, Conchalí, Lo Espejo, Cerro Navia; más bajo en Vitacura, Las Condes, La Reina. — PDF Minvu citado arriba.

### Inferences
- % de hogares en déficit sirve como indicador de presión por vivienda comparable entre comunas; el total absoluto está dominado por comunas grandes.

### Gaps
- URL directa del Excel de "Censos 2024, 2017 y 2002 por comuna y componente": no obtenida (la página del repositorio no expuso el enlace con extract_json; WebFetch de esa página fue denegado por permiso).
- Valores rectificados de las 52 comunas: solo parcialmente comprobados vía Observatorio Público (agregador).
- Déficit cualitativo y datos INE Censo 2024 por comuna (hogares, población): no consultados.

## 4. Registro Social de Hogares: hogares por tramo de CSE por comuna (RM)

### Takeaway
El MDSF publica en su CKAN (datos abiertos, CC-BY) el dataset mensual "Hogares en RSH según CSE - 2026" con hogares por tramo (0-40%, 41-50, 51-60, 61-70, 71-80, 81-90, 91-100) por país, región, comuna y unidad vecinal; último recurso 11/2026 (publicado 2026-12-01). No logré extraer la tabla comunal RM completa con Croma (la consulta datastore con DISTINCT devolvió un solo registro).

### Cited Findings
- Dataset y metadatos (API CKAN package_show, Croma extract_markdown): https://bid-ckan.ministeriodesarrollosocial.gob.cl/api/3/action/package_show?id=hogares-en-rsh-segun-cse-2026 ; 11 recursos mensuales CSV ene-nov 2026, licencia CC-BY-ES.
- CSV mensual 11/2026: https://bid-ckan.ministeriodesarrollosocial.gob.cl:443/dataset/7b04c1fb-d2a3-41e8-bd18-8c83ed7c9246/resource/46f2852b-47f0-431c-a55c-b1cc91fc1063/download/ind_85_86_202611.csv (resource_id 46f2852b-47f0-431c-a55c-b1cc91fc1063). CSV 04/2026 (leído parcialmente en búsqueda): .../resource/e5a8a208-15e2-4a59-b1c3-fd81625f0cc6/download/ind_85_86_202604.csv
- Estructura: columnas periodo; región; comuna (código CUT); unidad vecinal; hogares por tramo en país/región/comuna/uv; total. Valores 1 a 9 se enmascaran ("Valores entre 1 y 9"). Filas repetidas por unidad vecinal, por eso la fila comunal se duplica. Código RM = región 13.
- Único dato comunal RM extraído, periodo 202611, comuna 13105 (código CUT 13105 = El Bosque): 0-40%: 47.990; 41-50%: 6.371; 51-60%: 6.264; 61-70%: 6.292; 71-80%: 6.380; 81-90%: 6.765; 91-100%: 2.236; total 82.298 hogares. (Croma extract_markdown sobre datastore_search del recurso 46f2852b...; la correspondencia código-nombre es de mi conocimiento del CUT, no de la fuente.)
- Reporte BCN con fuente RSH/BIDAT, dic-2025, % por tramo (0-40/41-50/51-60/61-70/71-80/81-90/91-100) y total hogares RSH, distrito 13: El Bosque 55,5/8,4/7,5/8,1/8,4/9,1/3,1 (83.339); La Cisterna 45,1/8,0/7,7/8,9/10,2/14,1/5,9 (50.334); Lo Espejo 58,6/8,3/7,5/7,8/7,9/7,6/2,3 (50.911); Pedro Aguirre Cerda 55,7/8,7/7,5/8,1/8,1/8,6/3,3 (53.985); San Miguel 36,7/7,0/7,1/8,9/10,3/18,7/11,3 (67.586); San Ramón 57,9/8,1/7,2/8,0/8,0/8,1/2,7 (47.828); Región Metropolitana 46,8/8,1/7,7/8,7/9,4/13,2/6,2 (3.485.890). — [BCN Reporte Distrital 2026, distrito 13](https://www.bcn.cl/siit/reportesdistritales/pdf_distrito.html?anno_r=2026&distrito=13). Otros distritos RM (reportes distritales BCN, mismo formato) cubrirían las demás comunas; no consultados.
- Reporte regional BCN RM jul-2025: 47,8% de hogares RSH en tramo 0-40%, total 3.488.076 hogares. — [BCN Reporte Regional 2025 RM](https://www.bcn.cl/siit/reportesregionales/reporte_final.html?anno=2025&cod_region=13)
- Otro catálogo de referencia (agregador): [MIN-IA MDSF](https://min-ia.zonar.cl/munis/fuentes/mdsf.html) describe datasets "Hogares RSH por tramo CSE y comuna".

### Inferences
- Los totales RSH (hogares inscritos) no son el universo censal; no mezclar con los hogares del Censo sin advertirlo (ej. El Bosque: 50.233 hogares censo vs 82.298 inscritos RSH).

### Gaps
- Tabla comunal RM completa (52 comunas): no extraída. Intentado: datastore_search con filters región=13 y distinct (devolvió 1 registro, y el recurso 10/2026 devolvió 0), y datastore_search_sql (error interno). Sugerido: descargar el CSV 11/2026 y filtrar región=13, quitar duplicados por comuna (tomar columnas "- comuna"); o consultar datastore_search sin distinct con fields reducidos y paginación (limit/offset).
- Observatorio Social MDSF y Registro Social de Hogares por unidad vecinal: no revisados.

## Pendientes recomendados (no ejecutados por límite)
1. Probar query a geoide: Subsidios_DS19/MapServer/0?f=json (campos) y query con outStatistics por comuna/año.
2. Buscar PPT/PDF de la sesión de la Comisión de Vivienda del 15-sep-2026 (desglose 44.243) y cualquier cifra de caducidad.
3. Obtener URL directa del Excel de déficit por comuna (versión corregida) y extraer la tabla RSH RM completa.
4. Observatorio Urbano Minvu y datos.gob.cl: no consultados.
