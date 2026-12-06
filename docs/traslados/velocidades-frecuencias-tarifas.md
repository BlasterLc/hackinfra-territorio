# Velocidades, frecuencias y tarifas en Santiago: notas de investigación

> Notas del 5-dic-2026, **sin revisión humana**. Resumen y parámetros en [README.md](README.md).

# Velocidades, frecuencias y tarifas del transporte en Santiago (RM), al 5 de diciembre de 2026

Notas para la app de la hackathon. El tiempo puerta a puerta se calcula como (distancia en línea recta × factor de calles) / velocidad + espera + transbordos; el costo mensual sale de las tarifas.
Convenciones: «cálculo nuestro» = valor derivado por nosotros a partir de la fuente citada. Fechas en formato dd-mm-aaaa. Los datos anteriores a 2026 llevan su año.
Fuentes de datos de Croma: Ley Chile (`as_of` 04-11-2026) y Red Movilidad, que es el GTFS de DTPM (`as_of` 16-11-2026). Las herramientas de Croma no entregan una URL pública por consulta; se citan como «Croma · Red Movilidad (GTFS DTPM)» con la herramienta usada.

---

## 1. Velocidades máximas legales (Ley de Tránsito 18.290, texto refundido DFL 1/2007, modificado por Ley 21.103)

### Takeaway
El art. 145 de la Ley de Tránsito (texto refundido DFL 1 MTT/Justicia, 2007, publicado en 2009) fija 50 km/h en zona urbana para todo vehículo. En zona rural fija 100 km/h en caminos de una pista por sentido y 120 km/h en caminos de dos o más pistas por sentido; buses, camiones de 3.860 kg o más y transporte escolar quedan limitados a 90 km/h (los buses interurbanos, a 100 km/h). La Ley 21.103 (2018) bajó el límite urbano de 60 a 50 km/h. El art. 145 no trae una categoría aparte para «autopista urbana».

### Cited Findings
- **Ley 21.103.** Publicada en el Diario Oficial el 04-08-2018 (D.O. N.º 42.124) y promulgada el 17-07-2018. Su artículo único dice: «Reemplázase, en el ordinal 1.1 del número 1 del artículo 145 del decreto con fuerza de ley N° 1, de los Ministerios de Transportes y Telecomunicaciones y de Justicia, promulgado el año 2007 y publicado el año 2009, que fija el texto refundido, coordinado y sistematizado de la ley N° 18.290, de Tránsito, la frase "60 kilómetros por hora", por la siguiente: "50 kilómetros por hora"». Según el resumen de la BCN, el cambio rige para vehículos de menos de 3.860 kg de peso bruto y motocicletas en zonas urbanas — [Ley Chile, Ley 21.103 (vía Croma leychile_norm)](https://www.bcn.cl/leychile/navegar?idNorma=1121440)
- **Art. 145, texto vigente** (fuente secundaria: copia guardada del 04-12-2026, resumida, no literal) — [iura.cl, DFL 1 MTT art. 145](https://iura.cl/dfl-1-mtt-2009/145):
  - 1.1, zona urbana: vehículos de menos de 3.860 kg y motocicletas, **50 km/h**.
  - 1.2, zona urbana: vehículos de más de 17 asientos, buses, camiones de 3.860 kg o más y transporte escolar, **50 km/h**.
  - 2.1, zona rural: caminos de una pista por sentido, **100 km/h**.
  - 2.2, zona rural: caminos de dos o más pistas en un mismo sentido, **120 km/h**.
  - 2.3, zona rural: buses, camiones de 3.860 kg o más y transporte escolar, **90 km/h**; los buses interurbanos pueden circular a **100 km/h**.
  - Estos límites rigen «cuando no existen los riesgos o circunstancias» de los artículos anteriores.
- **DS 71/2019 MTT**, que modifica el Manual de Señalización (DS 78/2012). En su considerando 4 dice que «la ley 21.103 … redujo la velocidad de 60 kilómetros por hora a 50 kiló[metros por hora]» — [Ley Chile, Decreto 71 de 2019, idNorma 1149313 (vía Croma leychile_articles_search; URL armada con el idNorma que entregó Croma)](https://www.bcn.cl/leychile/navegar?idNorma=1149313)

### Inferences
- Para la app, el tope legal sirve solo como cota superior: en calles urbanas, 50 km/h. Las velocidades reales (sección 2) son 2,5 a 3 veces menores en punta.
- Las autopistas urbanas concesionadas de Santiago tienen límites distintos de 50 km/h según su señalización. El art. 145 no los fija como «autopista urbana», así que se requiere otra norma o la señalización de cada concesión (no verificado; ver Gaps).

### Gaps
- No pude leer en esta sesión el texto oficial completo del DFL 1/2007 en Ley Chile. La búsqueda en Croma con el `norm_id` 1007469 no devolvió artículos, por lo que el texto del art. 145 proviene de iura.cl, una fuente secundaria.
- No verifiqué los artículos 146 y siguientes, que regulan la facultad de fijar límites distintos mediante señalización, ni los límites de las autopistas urbanas de Santiago (Costanera Norte, Vespucio, Autopista Central, etc.). Hay que confirmarlos en Ley Chile o en el MOP/Coordinación de Concesiones.

---

## 2. Velocidades observadas: buses Red, Metro y automóvil, por período

### Takeaway
- **Buses Red (2025):** velocidad comercial de 15–16 km/h en punta mañana, 16–17 km/h en punta tarde y 17–18 km/h el resto del día, el mínimo en 13 años (en 2012 eran 23 km/h).
- **Metro (GTFS 2026, cálculo nuestro):** cerca de 33 km/h en L1 y 36 km/h en L4, contando el tiempo de viaje programado entre terminales.
- **Automóvil (TomTom 2025):** 19,9 km/h en punta mañana, 17,2 km/h en punta tarde y un promedio de 25 km/h (10 km en 23 min 54 s); 65,3 km/h en autopistas.

### Cited Findings
**Buses (Red Metropolitana de Movilidad)**
- La fuente es un informe publicado por el ministro de Transportes, Louis de Grange, en redes sociales el 18-03-2026. Según ese informe, en enero de 2012 la velocidad promedio de una micro en Santiago era de 23 km/h en punta matinal y en el día laboral, y de 21 km/h en punta tarde. En 2025: «En horario punta de la mañana se mantuvo durante todo el año entre 15 y 16 km/h; en punta tarde entre 16 y 17 km/h; y durante el día entre 17 y 18 km/h». Son «los promedios de velocidad más bajos en 13 años». El ministro escribió: «recuperar la velocidad comercial de los buses, que ha bajado a niveles récord» — [The Clinic, 19-03-2026](https://www.theclinic.cl/2026/03/19/micros-en-santiago-son-cada-vez-mas-lentas-velocidad-promedio-bajo-a-16-km-h-y-ministro-de-grange-apunta-a-aumento-de-autos-y-menos-capacidad-vial-por-ciclovias/amp/)
- En el mismo artículo, Rodrigo Fernández (U. de los Andes) dice: «Las velocidades típicas de los buses varían entre 18 y 20 km/h». Atribuye la caída al crecimiento del parque automotor, de alrededor de 5 % anual — [The Clinic, 19-03-2026](https://www.theclinic.cl/2026/03/19/micros-en-santiago-son-cada-vez-mas-lentas-velocidad-promedio-bajo-a-16-km-h-y-ministro-de-grange-apunta-a-aumento-de-autos-y-menos-capacidad-vial-por-ciclovias/amp/)

**Metro de Santiago**
- La red tiene 149 km, 7 líneas, 143 estaciones y 215 trenes, y registró 640 millones de viajes en 2024 (dato de 2024) — [Metro, Memoria Integrada 2024](https://www.metro.cl/documentos/memoria_metro_2024.pdf)
- **L1 (GTFS):** largo del trazado 19.142 m. El tiempo programado entre terminales es de 2.051 s en dirección Los Dominicos → Pajaritos y de 2.118 s en dirección Pajaritos → Los Dominicos (25 estaciones) — [Croma · Red Movilidad (GTFS DTPM), red_movilidad_route L1, as_of 16-11-2026]
  - → velocidad comercial programada de **33,6 km/h y 32,5 km/h** (cálculo nuestro: largo / tiempo entre terminales, sin la detención en terminales).
- **L4 (GTFS):** largo 23.237 m; 2.332 s entre Plaza de Puente Alto y Tobalaba en ambos sentidos (23 estaciones) — [Croma · Red Movilidad (GTFS DTPM), red_movilidad_route L4, as_of 16-11-2026]
  - → **35,9 km/h** (cálculo nuestro).

**Automóvil**
- **TomTom Traffic Index, Santiago, año 2025** — [TomTom Traffic Index, Santiago](https://www.tomtom.com/traffic-index/santiago-traffic/):
  - 10 km toman en promedio 23 min 54 s, 39 s más que en 2024.
  - Velocidad media en hora punta: 18,5 km/h, 1 km/h menos que en 2024.
  - Punta mañana: 10 km en 30 min 9 s, congestión media de 91,5 %, **19,9 km/h**.
  - Punta tarde: 10 km en 34 min 53 s, congestión de 110,6 %, **17,2 km/h**.
  - Autopistas: **65,3 km/h**.
  - Congestión media del año: 52,4 %; 125 horas perdidas al año en punta.
  - Peor día: jueves 8 de mayo, con 86 % de congestión y 167 % a las 18:00.
- Velocidad promedio del automóvil en todo el día: **≈ 25,1 km/h** (cálculo nuestro: 10 km / 23,9 min, según TomTom 2025).
- **Contexto de demanda:** los viajes diarios en auto pasaron de 4,1 millones en 2012 (EOD) a 6,1 millones en 2024 (Encuesta de Movilidad Sustentable de Cedeus, que no es la EOD oficial) — [Emol, 22-08-2024](https://www.emol.com/noticias/Nacional/2024/08/22/1140510/uso-medios-de-transporte-santiago.html)

### Inferences
- **Bus por período:** se puede usar el punto medio de cada rango de 2025: 15,5 km/h en punta mañana, 16,5 en punta tarde y 17,5 en valle. Es la velocidad sobre el recorrido del bus, con detenciones incluidas; la caminata y la espera se suman aparte.
- **Metro:** se puede usar ≈ 33–36 km/h según la línea (cálculo nuestro con el horario programado; no es una velocidad medida). Como el Metro tiene vía segregada, no hay una diferencia relevante entre períodos.
- **Automóvil:** TomTom mide la velocidad sobre toda la red, autopistas incluidas. Para viajes cortos dentro de la comuna, la velocidad real probablemente es menor que el promedio de 25 km/h (inferencia, no medida).

### Gaps
- No encontré el informe de gestión de DTPM con la velocidad comercial por período y año para citarlo directamente. Las cifras de buses vienen de prensa, que cita un gráfico publicado por el ministro; el artículo no da la URL del informe original.
- No encontré la velocidad comercial oficial de cada línea de Metro. La búsqueda en la Memoria 2024 llegó solo a los primeros 100.000 caracteres del PDF y no la mostró; una nota de Radio Agricultura de 2021 sobre la velocidad por línea no se pudo cargar.
- No hay velocidad de bus en horario nocturno. Tampoco datos de la UOCT ni de SECTRA sobre velocidades de automóvil en valle o de noche. No encontré los resultados de la EOD 2024 de SECTRA, si ya se publicaron.

---

## 3. Frecuencias (intervalos), esperas y transbordos

### Takeaway
- **Metro (GTFS):** en L1 pasa un tren cada 1 min 40 s en punta y cada 2 min 32 s en valle. Metro reporta una espera promedio de 1 min 40 s en 2025.
- **Buses Red (GTFS):** el intervalo depende mucho del recorrido.
  - Troncal 506: 4,7–9 min en punta.
  - Alimentador F13 (Bajos de Mena): 8–11 min.
  - Alimentador F12 (Bajos de Mena): 15–22,5 min.
  - De noche (01:00–05:30) los intervalos suben a 25–135 min.
- **Espera medida en paradero:** 4,15 min según mediciones en terreno de DTPM y 3,87 min con la app TranSapp (sin año único). Se modela como intervalo/2.
- **Transbordo:** con un solo pago se puede viajar hasta 120 min con hasta 2 transbordos. No conseguí una penalidad por transbordo medida (ver Gaps).

### Cited Findings
**Metro**
- **Horario de operación:** lunes a viernes de 6:00 a 23:00; sábado de 6:30 a 23:00; domingo y festivos de 7:30 a 23:00 — [Metro, Horarios y tarifas](https://metro.cl/el-viaje/horarios-y-tarifas). Una nota de 24horas de 21-03-2024 da 8:00 como apertura los domingos (dato antiguo) — [24horas](https://www.24horas.cl/te-sirve/metro-de-santiago/horario-metro-de-santiago-revisalo-aca)
  - En el GTFS, los primeros trenes salen de los terminales antes de esa hora en días hábiles (L1 a las 05:25; L5 a las 05:11:30) — [Croma · Red Movilidad, red_movilidad_routes_search system=metro, as_of 16-11-2026]
- **L1, estación Baquedano, dirección San Pablo, miércoles 09-12-2026:**
  - Entre 07:46:01 y 08:04:21 hay 12 salidas (07:46:01, 07:47:41, 07:49:21, …), es decir, **un tren cada 100 s**.
  - Entre 11:00:30 y 11:18:14 hay 8 salidas (11:00:30, 11:03:02, 11:05:34, …), es decir, **un tren cada 152 s**.
  - Fuente: [Croma · Red Movilidad (GTFS DTPM), red_movilidad_stop_departures BA_L1_V2]
- **Trenes por día hábil (lunes a jueves, ambos sentidos):** L1 925, L2 613, L3 457, L4 530, L4A 378, L5 636, L6 395 — [Croma · Red Movilidad, routes_search system=metro]
  - → intervalo promedio del día hábil: L1 ≈ 2,3 min y L4 ≈ 4,0 min (cálculo nuestro: horas de operación / (trenes/2)). Este promedio mezcla punta y valle.
- **Datos de Metro 2025:** cumplió el 99 % de la frecuencia programada, y la espera promedio fue de **1 minuto 40 segundos** (Memoria Integrada 2025, presentada el 11-06-2026) — [BioBioChile, 11-06-2026](https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/06/11/metro-de-santiago-reporta-un-99-de-cumplimiento-en-la-frecuencia-programada-de-trenes-durante-2025.shtml)

**Buses Red: intervalos del Programa de Operación según GTFS (días hábiles, servicio L)**
Fuente de todos los intervalos de esta parte: [Croma · Red Movilidad (GTFS DTPM), red_movilidad_routes_search, as_of 16-11-2026]. Los valores en minutos son cálculo nuestro a partir de `headway_seconds`.
- **506, Maipú – Peñalolén (troncal):**
  - 06:30–08:00: 540 s (ida) y 284 s (regreso).
  - 08:00–09:30: 415 s / 540 s.
  - 09:30–12:30: 490 s / 720 s.
  - 16:30–18:30: 400 s / 400 s.
  - 18:30–20:30: 400 s / 553 s.
  - 22:00–24:00: 1.028 s / 1.440 s.
  - 01:00–05:30: 1.472 s.
  - → **punta 4,7–9 min; valle 8–12 min; 22–24 h 17–24 min; madrugada 24,5 min**.
- **F13, Bajos de Mena – Mall Plaza Tobalaba (alimentador):**
  - 06:30–08:00: 490 s / 540 s.
  - 08:00–09:30: 540 s / 675 s.
  - 09:30–12:30: 514 s.
  - 22:00–24:00: 1.028 s / 720 s.
  - 01:00–05:30: 2.700 s / 3.240 s.
  - → **punta 8–11 min; valle ≈ 8,6 min; madrugada 45–54 min**.
- **F12, Bajos de Mena – (M) Plaza Puente Alto (alimentador, solo opera lunes a viernes):**
  - 06:30–08:00: 900 s.
  - 08:00–09:30: 1.349 s.
  - 09:30–12:30: 1.080 s.
  - 16:30–20:30: 1.200 s.
  - 22:00–24:00: 1.440 s (ida) / 3.600 s (regreso).
  - 01:00–05:30: 8.100 s (solo en un sentido).
  - → **punta 15–22,5 min; valle 18 min; madrugada 135 min**.
- **Franjas del Programa de Operación (día hábil):** 00:00–01:00, 01:00–05:30, 05:30–06:30, 06:30–08:00, 08:00–09:30, 09:30–12:30, 12:30–14:00, 14:00–16:30, 16:30–18:30, 18:30–20:30, 20:30–22:00 y 22:00–24:00 — [Croma · Red Movilidad, 506]
- **Advertencia de la fuente:** «Los buses operan por frecuencia; los horarios indican cada cuánto pasa un bus, no el minuto exacto» — [descripción de la herramienta Croma red_movilidad_stop_departures]

**Espera medida en paradero de bus**
- Mediciones en terreno de DTPM: **4,15 min**. TranSapp: **3,87 min** (2.464 observaciones). ADATRAP: 6 min. Moovit: 15 min. El documento no da un año único; menciona «ESEO 2017» y «Evaluación TranSapp 2019». Autores: Antoine, Arriagada, Hernández, Vera, Zúñiga y Munizaga (Equipo TranSapp) — [CCHIT UC, «grandes_datos_3»](https://cchit.ing.uc.cl/pdf/grandes_datos_3.pdf)

**Reglas de transbordo**
- Con un solo pago se puede viajar con «hasta dos transbordos» en «2 horas (120 minutos)» contadas desde el inicio de la primera etapa, en el mismo sentido y sin repetir recorrido de bus; uno de los transbordos puede ser Metro y otro Tren Nos — [Red, Rates (página EN, última modificación 04-04-2025)](https://www.red.cl/en/rates-and-top-ups/rates/)

### Inferences
- **La espera como intervalo/2 se ajusta bien a lo medido.** El 506 en punta da 2,4–4,5 min (cálculo nuestro), cerca de los 4,15 min medidos por DTPM. En Metro, 1 min 40 s / 2 = 50 s en punta, y el promedio informado de 1 min 40 s cubre todo el día.
- **Con intervalos largos, intervalo/2 sobrestima la espera,** porque la gente consulta la llegada del bus o el horario. Conviene limitar la espera (por ejemplo, a 15 min). Esta es una decisión de modelación nuestra, sin fuente.
- **Las familias de proyectos DS19 en la periferia dependen de alimentadores** como el F12 o el F13. Su espera en punta (4–11 min) puede ser 2 a 5 veces la del Metro. Es una variable clave para comparar dónde viven hoy con dónde vivirían.

### Penalidad por transbordo (literatura, leída tras el reinicio del límite de uso)
- García-Martínez, Cascajo, Jara-Díaz, Chowdhury y Monzon (2018), *Transportation Research Part A* 114, pp. 52–66, estiman una penalidad «pura» de transbordo de **≈ 15,2–17,7 minutos equivalentes de tiempo en vehículo**, con datos de preferencias declaradas de **Madrid, no de Santiago**. Es un orden de magnitud, no un valor local — [repositorio.uchile.cl](https://repositorio.uchile.cl/handle/2250/169339)
- Navarrete y Ortúzar (2013), *Transport Policy* 25(1), pp. 138–147, estudian Santiago (metro-metro, metro-bus, bus-metro, bus-bus). Según el resumen, la caminata fue el componente más penalizado, y los transbordos en estaciones intermodales en punta mañana tuvieron penalización. La página solo da el resumen, sin valores numéricos — [ing.uc.cl](https://ing.uc.cl/?p=325236)
- Inferencia: para Santiago se puede usar 15 min como supuesto de partida (basado en el estudio de Madrid, no medido localmente) y calibrar con el artículo completo de Navarrete y Ortúzar.

### Gaps
- No tengo una **penalidad de transbordo medida en Santiago** en minutos: el resumen de Navarrete y Ortúzar (2013) no da cifras y el único valor numérico es de Madrid. Falta leer el artículo completo.
- No muestreé intervalos de Metro en horario bajo (06:00–06:59 y 20:45–23:00), ni de las otras líneas en punta. Tampoco de recorridos 2xx/3xx/4xx ni de Tren Nos.
- No encontré tiempos medidos de caminata dentro de las estaciones de combinación de Metro, ni el tiempo de caminata hasta el paradero. La velocidad de caminata no se investigó en esta nota.

---

## 4. Tarifas vigentes en diciembre de 2026

### Tabla de tarifas (pesos chilenos)

Vigentes desde las 00:00 del 22-02-2026, congeladas hasta el 31-12-2026.

| Modo / perfil | Punta (07:00–08:59 y 18:00–19:59) | Valle (09:00–17:59 y 20:00–20:44) | Bajo (06:00–06:59 y 20:45–23:00) |
|---|---|---|---|
| Bus Red, adulto | 795 | 795 | 795 |
| Metro, adulto | 895 | 815 | 735 |
| Bus Red + Metro, adulto | 895 | 815 | 795 |
| Tren Nos (+ Metro), adulto | 895 | 815 | 735 |
| Estudiante de media y superior (TNE), todos los modos | 260 | 260 | 260 |
| Estudiante de básica | 0 | 0 | 0 |
| Adulto mayor, Bip! Adulto Mayor (integrada) | 390 | 390 | 390 |
| Adulto mayor, TAM (solo Metro) | 260 | 260 | 260 |

Fuente de las bandas horarias: metro.cl. El sábado se cobra la tarifa valle ($815).

### Takeaway
En diciembre de 2026 rigen las tarifas fijadas por la Res. Ex. 760 del MTT (13-02-2026). El gobierno las congeló hasta el 31-12-2026 y no hay una decisión sobre alzas posteriores. El cobro con QR tiene un tope de $42.000 al mes.

### Cited Findings
- **Res. Exenta 760 del MTT,** del 13-02-2026, publicada en el Diario Oficial N.º 44.382 el 21-02-2026 (CVE 2774190). Fija los valores de la tabla:
  - Buses, adulto: $795.
  - Metro: $895 en punta, $815 en valle y $735 en horario bajo. Trenes: los mismos valores.
  - Escolar de media y superior: $260 en buses, Metro y trenes. Escolar de básica: $0.
  - Límite de cobro de la Tarifa Inteligente: $42.000.
  - Rige desde las 23:59:59 del 21-02-2026.
  - El alza combina el ajuste del Panel de Expertos (0,6 %, $5, más 2,6 %, $20) y la Resolución N.º 3, que suma $25 a la tarifa adulta.
  - [Diario Oficial, 21-02-2026](https://www.diariooficial.interior.gob.cl/publicaciones/2026/02/21/44382/01/2774190.pdf)
- **Página de Metro, consultada en diciembre de 2026** — [Metro, Horarios y tarifas](https://metro.cl/el-viaje/horarios-y-tarifas):
  - Las bandas de lunes a viernes de la tabla.
  - Bus Red + Metro: $895 en punta, $815 en valle y **$795 en horario bajo**.
  - Sábado: $815.
  - TNE: $260 («aplica durante todo el año»).
  - TAM: $260, solo para Metro.
  - Bip! Adulto Mayor: $390 en Metro, Bus Red + Metro y Tren Nos + Metro.
- **Prensa que confirma los valores desde el domingo 22-02-2026 a las 00:00,** según el Panel de Expertos: buses Red, adulto $795; escolares de básica $0; escolares de media y superior $260; adultos mayores con tarifa integrada $390 — [En Cancha, 20-02-2026](https://www.encancha.cl/enlahora/movilidad/2026/02/20/confirman-alza-de-25-en-el-transporte-publico-de-santiago-estas-seran-las-nuevas-tarifas-a-contar-de-este-domingo/)
- **Congelamiento.**
  - Las tarifas del Sistema RED (buses, Metro y Tren Nos–Estación Central) quedan congeladas hasta el **31-12-2026**, según gob.cl («Plan Chile Sale Adelante») — [Meganoticias, 15-04-2026](https://www.meganoticias.cl/dato-util/519453-tarifa-transporte-publico-santiago-1ab-15-4-2026.html)
  - La medida se anunció el 23-03-2026; solo vi el titular: «Ministro de Hacienda informa congelamiento tarifas del transporte público durante todo 2026» — [CNN Chile, 23-03-2026](https://www.cnnchile.com/lodijeronencnn/ministro-de-hacienda-informa-congelamiento-tarifas-del-transporte-publico-durante-todo-2026_20260323/)
- **Después de diciembre.** Al 17-11-2026 «todavía no existe una decisión tomada sobre un aumento»; el gobierno lo evaluará con Hacienda. El fin del congelamiento «no implica por sí solo un aumento inmediato» — [El Desconcierto, 17-11-2026](https://eldesconcierto.cl/actualidad/pasaje-del-transporte-publico-santiago-subira-precio-fin-del-congelamiento-diciembre-n5464112)
- **Tope mensual DaleQR.** Sube de $40.000 a **$42.000 desde el 01-03-2026**. «Al alcanzar un tope de gasto mensual, el sistema deja de cobrar, permitiendo viajes ilimitados a costo cero». Es exclusivo para pagos con código QR en aplicaciones oficiales — [13.cl, 23-02-2026](https://www.13.cl/programas/noticias-13/servicios/no-solo-subio-el-pasaje-este-es-el-nuevo-tope-maximo-de-dale-qr)
- **Fuente desactualizada.** La página de tarifas de red.cl en inglés (última modificación 04-04-2025) todavía muestra los valores anteriores: bus $770, Metro $870/$790/$710, estudiante $250, Adulto Mayor $370 y TAM $250. No usarla para los valores vigentes — [Red, Rates](https://www.red.cl/en/rates-and-top-ups/rates/)
- **Pago Ágil.** Desde el 13-02-2026 se puede pagar con tarjeta bancaria sin contacto en Metro y Tren Nos (Res. Ex. 603 MTT, 04-02-2026), con la estructura tarifaria oficial — [Diario Oficial, 12-02-2026](https://www.diariooficial.interior.gob.cl/publicaciones/2026/02/12/44374/01/2768814.pdf)

### Inferences
- **Recargo al pasar de bus a Metro** (cálculo nuestro con la tabla de metro.cl): $100 en punta ($895 − $795), $20 en valle y $0 en horario bajo, porque ahí el pasaje del bus ya supera al del Metro.
- **Costo mensual con 2 viajes por día hábil y 22 días** (cálculo nuestro):

| Perfil | Costo mensual |
|---|---|
| Adulto, solo bus | $34.980 |
| Adulto, Metro o bus + Metro en punta | $39.380 |
| Adulto en valle | $35.860 |
| Estudiante de media o superior | $11.440 |
| Estudiante de básica | $0 |
| Adulto mayor con Bip! Adulto Mayor | $17.160 |

- Un adulto que paga con QR no gasta más de $42.000 al mes, aunque haga más viajes. Para un usuario frecuente en punta, el tope casi coincide con el costo de 2 viajes diarios.
- Una familia periférica que necesita 3 etapas o más viaja con un solo pasaje si cumple la regla de 120 min y 2 transbordos. Si el viaje pasa de 120 min (posible desde comunas periféricas en punta), habría que pagar otro pasaje (inferencia a partir de la regla).

### Gaps
- No verifiqué el precio anual de la TNE (la tarjeta) ni las reglas del pase escolar en educación superior; no forman parte de la tarifa por viaje.
- No hay valores oficiales para enero de 2027: existe riesgo de alza cuando termine el congelamiento.
- No encontré la página oficial de DTPM con las tarifas vigentes. Usé el Diario Oficial y metro.cl.

---

## 5. Parámetros recomendados por modo y período

### Takeaway
Hay valores con fuente para la velocidad del bus y del automóvil en punta y en el día, para el Metro (calculado del GTFS) y para intervalos y esperas. En el período nocturno faltan velocidades con fuente, y la penalidad por transbordo sigue sin valor medido. Todo valor que no aparece tal cual en la fuente se marca como cálculo nuestro o supuesto.

### Tabla de parámetros

| Modo | Período | Velocidad (km/h) | Intervalo (min) | Espera (min) | Transbordo (min) | Base / fuente |
|---|---|---|---|---|---|---|
| Bus Red, troncal | Punta mañana (06:30–09:30) | 15,5 (rango 2025: 15–16) | 5–9 (506) | 4 | ver nota (a) | Velocidad: The Clinic, 19-03-2026 (datos 2025). Intervalo: GTFS, 506. Espera: medición DTPM 4,15 min (CCHIT) y cálculo nuestro con intervalo/2 |
| Bus Red, troncal | Punta tarde (16:30–20:30) | 16,5 (rango 2025: 16–17) | 6,7–9 (506) | 3,5–4,5 | (a) | The Clinic 2026; GTFS 506; cálculo nuestro |
| Bus Red, troncal | Valle (09:30–16:30) | 17,5 (rango 2025: 17–18) | 8–12 (506) | 4–6 | (a) | The Clinic 2026; GTFS 506; cálculo nuestro |
| Bus Red, alimentador periférico | Punta | 15,5 (sin dato propio; se usa el promedio del sistema) | 8–22,5 (F13, F12) | 4–11 | (a) | GTFS F12 y F13; cálculo nuestro |
| Bus Red, alimentador periférico | Valle | 17,5 (ídem) | 8,6–18 | 4–9 | (a) | GTFS F12 y F13; cálculo nuestro |
| Bus Red | Noche (22:00–24:00) | sin fuente (supuesto: igual a valle) | 17–24 | 8,5–12 | (a) | GTFS 506, F12 y F13; cálculo nuestro |
| Bus Red | Madrugada (01:00–05:30) | sin fuente | 24,5–135 | 12 o más (conviene limitar) | (a) | GTFS 506, F12 y F13; cálculo nuestro |
| Metro | Punta | 32,5–35,9 | 1,7 (L1) | ≈ 1 | (a) | GTFS L1 y L4 (cálculo nuestro); salidas en Baquedano |
| Metro | Valle | 32,5–35,9 | 2,5 (L1); promedio diario de L4 ≈ 4 | ≈ 1,3–2 | (a) | GTFS (cálculo nuestro); espera promedio 2025 de 1 min 40 s (Memoria 2025, vía BioBio) |
| Metro | Bajo y noche | 32,5–35,9 | sin muestra | sin dato | (a) | Cierra a las 23:00 (metro.cl) |
| Automóvil | Punta mañana | 19,9 | — | — | — | TomTom 2025 |
| Automóvil | Punta tarde | 17,2 | — | — | — | TomTom 2025 |
| Automóvil | Promedio del día | ≈ 25,1 | — | — | — | TomTom 2025 (cálculo nuestro: 10 km en 23:54) |
| Automóvil | Autopista | 65,3 | — | — | — | TomTom 2025 |
| Cualquier vehículo | Tope legal urbano | 50 | — | — | — | Art. 145 Ley de Tránsito y Ley 21.103 |

**Nota (a), penalidad por transbordo.** No hay un valor medido para Santiago. Propuesta, marcada como supuesto nuestro:
- tiempo de transbordo = caminata entre andenes o paraderos + espera del modo siguiente (intervalo/2);
- más una penalidad fija de **≈ 15 min equivalentes por transbordo**, tomada del estudio de Madrid (15,2–17,7 min; García-Martínez et al., 2018, ver sección 3), a calibrar con Navarrete y Ortúzar (2013) para Santiago.

### Cited Findings
- Las fuentes de cada fila están en las secciones 1 a 4. La tabla resume, y todo valor derivado está marcado como cálculo nuestro.

### Inferences
- **El bus fija el tiempo de viaje en la periferia.** A 15,5 km/h en punta, un tramo de 10 km en bus demora ≈ 39 min sobre el vehículo. El mismo tramo en Metro demora ≈ 18 min a 33 km/h (cálculo nuestro). Antes de ambos hay que sumar la espera y la caminata.
- **Velocidad del auto vs. bus en punta:** la diferencia es de unos 4 km/h (19,9 vs. 15,5). El auto, además, no tiene espera ni transbordos.

### Gaps
- Sin fuente en esta nota:
  - velocidad de caminata;
  - factor de calles (detour);
  - velocidad del bus de noche;
  - velocidad del auto en valle y de noche;
  - penalidad por transbordo;
  - tiempo de acceso a los andenes de Metro.
- El valor de la velocidad del bus por período viene de prensa, que cita un gráfico del MTT. Para la versión final conviene conseguir el informe de gestión de DTPM o los datos ADATRAP.
- La muestra de intervalos es pequeña: 3 recorridos de bus y 1 línea de Metro con salidas por hora. Para la app conviene calcular los intervalos del GTFS completo de DTPM por paradero cercano a cada proyecto DS19.
