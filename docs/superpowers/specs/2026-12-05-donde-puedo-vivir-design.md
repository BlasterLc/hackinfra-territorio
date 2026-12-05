# ¿Dónde puedo vivir? Diseño

Hack Infra Futuro, track Sociedad, Ciudades y Territorio. **Entrega: domingo 6-dic, 13:00.**
Estado: pendiente de aprobación del equipo.

## Intención

Una familia que puede optar a vivienda con subsidio elige entre proyectos sin ver cómo
cambiaría su vida: cuánto gastaría en moverse, si queda lejos del trabajo y del colegio,
qué consultorio tiene cerca y si hay riesgos en la zona. Esa información está repartida
entre fuentes que no se hablan. La juntamos en una comparación entendible:
**«tu vida hoy» frente a «tu vida en cada proyecto»**.

La usuaria principal es una persona que decide por su familia, en la Región Metropolitana.

## Objetivos

- Un flujo que funcione de principio a fin, en una URL pública.
- Comparar hasta 3 proyectos DS19 contra la situación actual, con costos mensuales.
- Cada dato con su fuente y fecha; cada estimación marcada como estimación.
- El código calcula; el modelo solo explica.

## No objetivos

- Otras regiones, cuentas de usuario, postulación en línea, WhatsApp o voz.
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

El formulario se pide **por niveles** (propuesta), para que nadie abandone:

| Nivel | Qué pide | Qué desbloquea |
|---|---|---|
| Mínimo (menos de 1 minuto) | Dónde viven y a dónde va cada uno, en auto o transporte público | Distancias, tiempo, costo de moverse, salud, colegios y riesgo |
| Opcional: gastos | Vivienda actual y estimada, otros gastos | Total mensual comparado |
| Opcional: postulación | Datos para los requisitos DS19 | Qué requisitos se cumplen |

Quien vive de allegado puede poner vivienda $0.

1. **Mi familia hoy** (formulario corto)
   - Punto en el mapa: dónde viven.
   - Integrantes que se desplazan: tipo (trabajo o estudio), punto de destino, días por
     semana y medio (auto o transporte público).
   - Gasto mensual actual: vivienda, otros gastos fijos (opcional), rendimiento del auto
     en km/l si tienen (valor por defecto editable).
   - Datos de postulación: los mínimos que exijan los requisitos del DS19.
2. **¿Puedo optar al DS19?** Resultado: cumple, no cumple o falta dato, con el requisito
   y su fuente.
3. **Proyectos.** Mapa y lista de proyectos DS19 de la RM, con año, estado de obra y
   número de viviendas. El usuario elige hasta 3.
4. **Comparación** (la pantalla central):

```
                      Hoy        Proyecto A     Proyecto B
Moverse al mes        $ 78.000   $ 112.000      $ 64.000
Vivienda al mes       $320.000   (lo ingresas)  (lo ingresas)
Km a la semana        140        210            115
Paradero / Metro      350 m      900 m          200 m
Consultorio           600 m      1,8 km         400 m
Colegios a 1 km       4          1              6
Riesgo en plano       sin dato   inundación     sin zona marcada
```
(cifras de ejemplo)

   Debajo, un resumen en lenguaje simple con ventajas y alertas, y una ficha para
   compartir o imprimir.

Incluye un botón **«familia de ejemplo»** (ficticia) que llena todo, para la demo.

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

| Dato | Fuente | Comprobada el 5-dic |
|---|---|---|
| Proyectos DS19 | `geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS19` (capa 0) | Sí |
| Áreas de riesgo | `.../IPT/IPT_AREA_RIESGO` | Sí; la capa 2 (planes intercomunales) falta probar |
| Paraderos, Metro, recorridos | Croma, Red Movilidad (`api.croma.run/cl/red-movilidad/...`) | Documentación sí; falta la llave |
| Requisitos DS19 | Ley Chile (vía Croma) y minvu.gob.cl | Falta extraerlos |
| Precio de bencina | `api.bencinaenlinea.cl/api/busqueda_estacion_filtro` | Sí |
| Salud | IDE Minsal, `ESTABLECIMIENTOS_12062026_DES.zip` en minsal.cl | Enlace sí; falta abrirlo |
| Colegios | datosabiertos.mineduc.cl, `Directorio-EE-oficial-2026.rar` | Enlace sí; falta abrirlo |
| UF | mindicador.cl | Sí |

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

- Aplicación Next.js con TypeScript, mapa con Leaflet o MapLibre, desplegada en Vercel.
- Scripts que descargan y convierten las fuentes a JSON estático versionado: la demo no
  depende de que los servidores públicos respondan.
- Rutas de servidor solo para Croma y el modelo.
- Cálculos como funciones puras con pruebas.
- Explicación con un modelo abierto de Velum Labs; si falla, texto por plantilla.
- El modelo recibe cifras ya calculadas y no puede inventar números.
- Privacidad: los datos de la familia quedan en el navegador. A Croma y al modelo se
  envían solo coordenadas o cifras, sin identificadores.

## Criterio de término

Con la familia de ejemplo, en la URL pública: formulario, resultado de requisitos,
elección de 2 proyectos, comparación con costos, transporte, salud, colegios y riesgo,
resumen y fuentes. Sin errores en un teléfono y en un computador.

## Orden de trabajo y recorte

1. Esqueleto desplegado y datos DS19 en el mapa.
2. Costos de movilidad y comparación.
3. Salud, colegios, riesgo, transporte.
4. Requisitos DS19 y resumen del modelo.
5. Pulido, video, publicación en redes y pitch.

Si falta tiempo se recorta en este orden: recorrido directo, colegios, resumen del modelo,
requisitos completos (queda lista con enlace oficial).

## Queda a criterio de quien construya

Diseño visual, librería de mapa, estructura de carpetas, factor de calle, valores por
defecto editables y reparto fino de tareas.

## Por confirmar con la organización

Forma de entrega, si piden repo público o video, y duración del pitch.

## Decisiones abiertas (para seguir conversando)

| # | Pregunta | Opciones | Recomendación |
|---|---|---|---|
| 1 | Costo de vivienda en cada proyecto | a) La familia lo escribe si lo sabe. b) Simulador de dividendo | a |
| 2 | Si se mudan, ¿los hijos cambian de colegio? | a) Interruptor «podría cambiar a uno cercano». b) Nadie cambia | a |
| 3 | ¿Pedimos la situación actual por niveles? | a) Sí. b) Otra forma | a |
| 4 | ¿Qué sabe hacer cada uno y quién trabaja de noche? | Anotar aquí | |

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
