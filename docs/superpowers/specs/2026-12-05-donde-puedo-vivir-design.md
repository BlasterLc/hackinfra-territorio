# ¿Dónde puedo vivir? Diseño

Hack Infra Futuro, track Sociedad, Ciudades y Territorio. **Entrega: domingo 6-dic, 13:00.**
Estado: **aprobado el 5-dic en la noche.** Se sube para que el resto del equipo lo revise.

## Intención

Una familia que puede optar a vivienda con subsidio elige entre proyectos sin ver cómo
cambiaría su vida: cuánto gastaría en moverse, si queda lejos del trabajo y del colegio,
qué consultorio tiene cerca y si hay riesgos en la zona. Esa información está repartida
entre fuentes que no se hablan. La juntamos en una comparación entendible:
**«tu vida hoy» frente a «tu vida en cada proyecto»**.

La usuaria principal es una persona que decide por su familia, en la Región Metropolitana.
El Serviu aparece al final, como quien la atiende.

Un organizador nos comentó que el Serviu había pedido un track propio y que incluirlo puede
sumar. Es su opinión, no un respaldo: no decir que el Serviu nos apoya. Advirtió el riesgo
de ideas repetidas y recomendó subir creatividad.

## Objetivos

- Un flujo que funcione de principio a fin, en una URL pública.
- Comparar hasta 3 proyectos DS19 contra la situación actual, con costos mensuales.
- Cada dato con su fuente y fecha; cada estimación marcada como estimación.
- El código calcula; el modelo solo explica.

## No objetivos

- Otras regiones, cuentas de usuario, postulación en línea o WhatsApp.
- Un panel para el Serviu o la CChC: solo visión en el pitch.
- Precio de venta o cupos disponibles (no encontramos fuente abierta).
- DS49: solo si sobra tiempo, después de que todo lo anterior funcione.

## Anti-objetivos (sería un fracaso aunque funcione)

- Un mapa con capas sin conclusión para la familia.
- Un chat sobre documentos.
- Afirmar «calificas», «hay cupo» o «te alcanza» sin respaldo.
- Pedir RUT, ClaveÚnica, nombres o dirección escrita.

## Restricciones

- Código nuevo, escrito durante el evento. Rumbo a Casa es solo inspiración: no se copia
  código, reglas ni textos. Los requisitos se sacan de nuevo desde la fuente oficial.
- Tres personas, una noche. Congelar código el domingo a las 11:00.
- Créditos de Croma limitados: toda respuesta se guarda en caché.
- Llaves en `.env`; nunca en el repo.

## Flujo

```
0. ¿CÓMO NOS CUENTAS?     1. MI FAMILIA HOY     2. PROYECTOS         3. COMPARAR             4. QUÉ HAGO AHORA
Hablando / Chat /    ──►  ficha que se llena ──► elijo hasta 3   ──►  un día en tu nueva ──►  ficha para el Serviu
Formulario                y confirmo             (mapa y lista)       vida + tabla            requisitos, Minvu Conecta
```

Botón **«familia de ejemplo»** (ficticia) que salta a la comparación, para la demo.

### Tres formas de contar, una sola ficha

| Modo | Para quién | Orden de construcción |
|---|---|---|
| Formulario | Quien prefiere ver y corregir; funciona siempre | 1.º |
| Voz (ElevenLabs Agents) | Quien lee o escribe poco, adultos mayores | 2.º |
| Chat | Lugar ruidoso o no quiere hablar | 3.º |

- Las tres llenan los mismos campos; la comparación no sabe por dónde llegaron.
- Se puede cambiar de modo sin perder lo ingresado.
- En voz y chat la ficha se llena a la vista, y siempre se confirma antes de comparar.
- La ubicación se dice como la gente la conoce («cerca del metro La Cisterna»): se busca el
  paradero en Croma y se confirma en el mapa. En el formulario se marca en el mapa.
- El agente solo recoge datos mediante herramientas del cliente (`@elevenlabs/react`).
- Chat con el mismo agente en modo texto **(por confirmar en la prueba)**; si no, modelo de
  Velum Labs.
- La app avisa que en voz el audio pasa por ElevenLabs.
- **Prueba de 1 hora al inicio**, con ruido real: español chileno, un lugar y dos integrantes.
  Si no resulta, la voz queda solo como narración del resultado.

### Ficha de la familia, por niveles

| Nivel | Qué pide | Qué desbloquea |
|---|---|---|
| Mínimo (menos de 1 minuto) | Dónde viven y, por integrante que se desplaza: trabajo o estudio, destino, días por semana, auto o transporte público | Un día en tu vida, distancias, costo de moverse, salud, colegios y riesgo |
| Opcional: gastos | Vivienda actual y estimada, otros gastos, rendimiento del auto | Total mensual comparado |
| Opcional: postulación | Datos para requisitos DS19; si ya tiene un subsidio sin aplicar | Requisitos y aviso de prioridad |

Quien vive de allegado puede poner vivienda $0. Cada destino de estudio tiene el
interruptor «podría cambiar a un colegio cercano».

### Proyectos

Mapa y lista de proyectos DS19 de la RM declarados desde 2023 (82 al 5-dic), con año,
estado de obra y número de viviendas. El mapa es apoyo, no la conclusión.

### Comparación: la pantalla central

Primero **«un día en tu nueva vida»**, con el titular anual:

```
Elige proyecto:  [ Hoy ]  [ Proyecto A ]

06:20  Sale mamá ─── 55 min ───► trabajo 07:15     (hoy: 35 min)
07:30  Colegio a 600 m, gratuito                    (hoy: 1,2 km)
19:40  Llega mamá                                   (hoy: 19:10)

Al año: 160 horas más viajando
```

Los horarios son estimaciones por distancia y la pantalla lo dice. Debajo, la tabla:

```
                      Hoy        Proyecto A     Proyecto B
Moverse al mes        $ 78.000   $ 112.000      $ 64.000
Vivienda al mes       $320.000   (lo ingresas)  (lo ingresas)
Horas al mes viajando 40         53             36
Paradero / Metro      350 m      900 m          200 m
Consultorio           600 m      1,8 km         400 m
Colegios a 1 km       4          1              6
Riesgo en plano       sin dato   inundación     sin zona marcada
```
(cifras de ejemplo)

Y un resumen en lenguaje simple, con botón para escucharlo si sobra tiempo.

### Qué hago ahora

- **Ficha para el Serviu**, para imprimir o compartir: requisitos declarados, qué falta con su
  fuente, proyectos de interés y si tiene subsidio sin aplicar.
- Requisitos DS19 (ver versión mínima).
- Derivación a Minvu Conecta y aviso de prioridad según la Res. Ex. 1.824, **previa lectura
  de la resolución**.

### Ideas de creatividad adoptadas (5-dic, 22:00)

- **Familia de ejemplo** ficticia que vive en Cerro Navia y compara dos DS19 reales: Andes
  Quilicura III y Los Suspiros 1.
- **Ficha para el Serviu con QR**, sin servidor: los datos viajan dentro del enlace. Solo
  requisitos, proyectos de interés y si hay subsidio sin aplicar; nunca ubicaciones ni gastos.
- **Carrera de mañanas:** hoy y el proyecto salen a la misma hora en el mapa y se ve cuál
  llega primero. Va después del flujo completo.
- **Horas en jornadas:** «160 horas más al año son 20 jornadas de 8 horas».
- La «zona de vida posible» (búsqueda al revés) queda como visión en el pitch.
- Chroma no entra en el producto: los requisitos son una lista fija con enlace a su fuente.

### Mapa 3D, Firecrawl y resumen (5-dic, 22:25)

- **Mapa:** 2D para marcar lugares y elegir proyectos; **3D inclinado** en la comparación y la
  carrera de mañanas, con botón 2D/3D y un pilar de color sobre el proyecto (no se simula el
  edificio futuro). Los volúmenes dependen de OpenStreetMap: en la periferia hay pocos.
- **Firecrawl:** solo en scripts, para requisitos DS19 y tarifa desde páginas oficiales, con URL,
  fecha y revisión a mano. No se extraen precios ni cupos de inmobiliarias.
- **Velum (Inkling 2 Mini):** solo redacta el resumen; se descarta si inventa cifras o usa
  «calificas», «hay cupo» o «te alcanza».

## Cálculos

- **Distancia:** línea recta multiplicada por un factor de calle, marcada como estimación.
  Ruteo real por calles queda como mejora.
- **Auto:** km mensuales / rendimiento × precio de la bencina. Precio: mediana de las
  estaciones de la RM.
- **Transporte público:** viajes mensuales × tarifa. La tarifa va en configuración, con su
  fuente verificada; se muestra además si hay recorrido directo entre paraderos cercanos.
- **Tiempo de viaje (decisión del redactor):** con tarifa plana el costo en transporte
  público casi no cambia entre proyectos, así que se muestra además el tiempo estimado por
  trayecto (distancia y velocidad promedio configurable) y las horas al mes. Destinos a
  distancia caminable cuentan sin costo. Comunas fuera de Red: tarifa marcada como «sin dato».
- **Vivienda en el proyecto:** la familia ingresa arriendo o dividendo estimado; vacío se
  muestra como «sin dato», nunca como cero.
- **Total:** solo suma filas con dato y dice cuáles faltan.
- **Riesgo:** punto del proyecto dentro de un área de riesgo del plan regulador. «Sin zona
  marcada» no significa «sin riesgo»; se dice así en pantalla.

## Requisitos DS19: versión mínima (decisión del redactor)

Lista de requisitos con su fuente oficial, marcando cada uno como «según lo que ingresaste,
se cumple / no se cumple / falta dato». Nunca un veredicto global de «calificas». Si no se
alcanzan a verificar las reglas, queda la lista con enlace oficial; el criterio de término
acepta esa versión.

## Fuentes

| Dato | Fuente | Estado al 5-dic |
|---|---|---|
| Proyectos DS19 | `geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS19` (capa 0) | Comprobada |
| Áreas de riesgo | `.../IPT/IPT_AREA_RIESGO` | Capa 0 comprobada; capa 2 (intercomunales) falta |
| Paraderos, Metro, recorridos | Croma, Red Movilidad | Probada con MCP y con llave |
| Precio de bencina | `api.bencinaenlinea.cl/api/busqueda_estacion_filtro` | Comprobada |
| Salud | IDE Minsal, `ESTABLECIMIENTOS_12062026_DES.zip` | Abierta: 1.071 en la RM con coordenadas |
| Colegios | Mineduc, `Directorio-EE-oficial-2026.rar` (RAR5, CSV) | Abierta: 3.220 en la RM con coordenadas y tramo de pago. **Eliminar `MRUN` y `RUT_SOSTENEDOR`** |
| Requisitos DS19 | minvu.gob.cl y Ley Chile (Croma) o Firecrawl | **Falta extraerlos** |
| Tarifa de transporte | Por definir | **Falta verificar** |
| UF | mindicador.cl | Comprobada |

No verificamos condiciones de uso de cada fuente.

Los proyectos de la capa incluyen obras antiguas o terminadas. Por defecto se muestran los
declarados desde 2023 o con obra sin inicio o en ejecución; el resto, con un filtro. En
todos se advierte: «confirma disponibilidad con la inmobiliaria o el Serviu».

**Respaldo de Croma (decisión del redactor):** se integra y prueba temprano. Si la llave
no llega o no alcanza, los paraderos se sacan del GTFS público de DTPM.

## Enfoques considerados

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Mapa y comparación para la familia** (elegido) | Usuario claro, demo alcanzable, cruce real de datos | Puede parecer «otro mapa» si la comparación es débil |
| B. Asistente por voz o WhatsApp | Accesible y llamativo | Costo de integrar el canal; muy parecido a Rumbo a Casa |
| C. Radar para municipios o CChC | Muy de territorio | Usuario lejano; impacto más difícil de explicar |

El equipo eligió A el 5-dic y pidió sumar costos de la familia (bencina, movilidad, gasto)
y su contexto (dónde viven, estudian, consultorios cerca).

## Decisiones técnicas (propuesta, corregible)

| Parte | Elección |
|---|---|
| App | Vite + React + TypeScript, publicada en Cloudflare Workers (archivos estáticos + rutas `/api`). Sin AWS (decidido el 5-dic) |
| Mapa | MapLibre GL con fondo de OpenFreeMap |
| Cruces geográficos | Funciones propias de distancia; riesgo consultado al servicio del Minvu (sin Turf) |
| Datos | JSON generado antes y versionado en el repo |
| Transporte | Croma precalculado por proyecto; en vivo solo para la casa y lugares dichos |
| Voz | ElevenLabs Agents |
| Explicación | Modelo abierto de Velum Labs, con texto por plantilla de respaldo |
| Base de datos | Ninguna |

- Cálculos como funciones puras con pruebas; el modelo no calcula ni inventa cifras.
- Los datos de la familia quedan en el navegador. A servicios externos va solo lo necesario
  y sin identificadores; el audio en modo voz pasa por ElevenLabs.
- Llaves en `.env`: `CROMA_API_KEY`, `ELEVENLABS_API_KEY` y la de Velum.

## Criterio de término

Con la familia de ejemplo, en la URL pública: ficha, elección de 2 proyectos, un día en tu
nueva vida, tabla con costos, transporte, salud, colegios y riesgo, requisitos (o lista con
enlace oficial), ficha para el Serviu y fuentes. Sin errores en teléfono y computador.

## Orden de trabajo y recorte

1. Acordar los campos de la ficha. Esqueleto desplegado. Prueba de voz de 1 hora.
2. Datos y cálculos; formulario; proyectos en mapa y lista.
3. Un día en tu nueva vida y tabla comparada.
4. Voz; salud, colegios, riesgo.
5. Chat, requisitos, ficha Serviu.
6. Pulido, video, publicación en redes y pitch. Congelar domingo 11:00.

Si falta tiempo se recorta en este orden: narración en audio, carrera de mañanas, chat,
colegios, recorrido directo, QR, requisitos completos (queda lista con enlace), voz. Nunca
el formulario, la comparación ni la ficha para el Serviu imprimible.

## Reparto propuesto

| Persona | Frente |
|---|---|
| 1 | Datos, cruces geográficos, cálculos y requisitos DS19 |
| 2 | Mapa, comparación y un día en tu vida |
| 3 | Voz y chat; luego ficha Serviu y pitch (parte de `docs/pitch.md`; se reparte al final) |

## Queda a criterio de quien construya

Diseño visual, estructura de carpetas, factor de calle, velocidades, valores por defecto
editables y reparto fino de tareas.

## Por confirmar con la organización

Forma de entrega, si piden repo público o video, y duración del pitch.

## Decisiones cerradas (5-dic)

- Costo de vivienda: la familia lo escribe si lo sabe, con opción «no sé todavía». Sin
  simulador de dividendo. La familia de ejemplo usa un valor ficticio marcado como ejemplo.
- Tres frentes en paralelo, en tres computadores. Lo primero es un contrato común en `main`:
  campos de la ficha, formato de cada proyecto y familia de ejemplo.
- Serviu: no sabemos qué pidió; no se presenta como solicitud suya. La ficha para el Serviu
  se mantiene.

## Pendientes

- Confirmar que la cifra de 44.243 subsidios aparece en su fuente antes de usarla en el pitch.

Para aportar ideas, escribir abajo con su nombre.

## Ideas del equipo

### Aportes desde la investigación del 5-dic (Claude, desde el chat del equipo)

Propuestas; no cambian el alcance de arriba. Cifras y fuentes en [docs/datos](../../datos/README.md).

- **Derivar a Minvu Conecta al final del flujo.** Desde la Res. Ex. 1.824 (dic-2025) la
  inscripción es obligatoria para todo programa habitacional. Nos posiciona como complemento.
  Ver [04-minvu-conecta.md](../../datos/04-minvu-conecta.md).
- **Aviso de prioridad para quien ya tiene subsidio.** La misma resolución da prioridad a quienes
  tienen un subsidio sin aplicar en proyectos del Serviu. Un texto fijo con la fuente basta.
- **Alerta de vencimiento (si sobra tiempo).** El certificado DS1 dura 21 meses más 18 de cobro.
- **Lámina de oferta para la CChC sin pantalla nueva.** 27 de 52 comunas de la RM no tienen
  proyecto DS19 declarado desde 2023, según la misma capa que usamos
  ([ds19-rm-desde-2023.csv](../../datos/ds19-rm-desde-2023.csv), por regenerar con script).
- **Advertencia de tramo en requisitos.** El Minvu reconoce que adultos mayores postulan al DS1
  tramo 2 sin poder obtener el crédito que exige; vale una línea de aviso si se muestran tramos DS1.
- **Firecrawl para extraer requisitos DS19** desde minvu.gob.cl con la fuente pegada, si Croma
  no alcanza para Ley Chile.

### Revisión del diseño aprobado (Claude, 5-dic 20:40)

- **Pendiente resuelto:** la cifra de 44.243 está en la nota de la Cámara del 15-sep-2026
  ([fuente](https://www.camara.cl/cms/?p=99441)). La misma presentación del Minvu agrega
  54.342 subsidios DS27 pendientes y más de 1,7 millones de requerimientos de vivienda.
- **Reparto:** el frente 3 carga voz, chat, requisitos, ficha Serviu y pitch. Propuesta: la
  extracción de requisitos DS19 pasa al frente 1 (es dato), y el pitch parte desde
  [docs/pitch.md](../../pitch.md), que ya está armado.
- **Orden de recorte:** la ficha para el Serviu no aparece en la lista, así que nunca se recorta.
  Conviene dejarlo explícito: es el gancho del pitch de descongestión.
- **Familia de ejemplo con territorio real:** que viva en Cerro Navia, comuna con 845 hogares en
  campamentos y sin proyecto DS19 ni DS49 nuevo desde 2023 ([07](../../datos/07-comunas-rm.md)),
  y compare dos DS19 reales. La familia es ficticia; los lugares y datos, reales.
- **Res. 1.824:** artículos útiles ya resumidos en [01](../../datos/01-subsidios-sin-aplicar.md)
  (2 f, 4.2, 5.1 e, 11.2); leer el PDF oficial antes de escribir el texto.

### Propuestas para subir creatividad (un mentor dijo que maxeamos impacto pero falta creatividad)

Ordenadas por efecto en la demo y costo. Detalle en el chat del equipo.

1. **Carrera de mañanas:** en «un día en tu nueva vida», dos puntos salen a la misma hora en el
   mapa (hoy y el proyecto) y se ve cuál llega primero. Una animación sobre la línea recta ya
   calculada; la voz narra el día.
2. **Zona de vida posible:** búsqueda al revés. Cada integrante dice cuánto acepta viajar; la
   intersección de esos radios (Turf) es la zona donde la vida de toda la familia funciona, y ahí
   se marcan los proyectos. Deja de ser «un buscador de casas».
3. **Ficha para el Serviu en un QR:** los datos viajan dentro del código, sin servidor ni base de
   datos. El funcionario lo escanea y ve el caso ordenado. Privacidad y descongestión en un gesto.
4. **Horas de vida:** traducir el tiempo extra de viaje a algo sentido («160 horas al año son
   20 jornadas laborales»). Solo texto.
