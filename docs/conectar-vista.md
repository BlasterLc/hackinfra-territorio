# Cómo conectar las pantallas con el backend

El backend está en `lib/` (funciones puras) y `worker/` (rutas `/api`). La vista no calcula
nada: llama a estas funciones. Los tipos están en `lib/tipos.ts`.

## Cargar datos (una vez)

```ts
const datos = await cargarDatos()                      // lib/cliente.ts · lanza si faltan los JSON
const entornoHoy = ficha.hogar ? await entornoDe(ficha.hogar, datos) : null
const { hoy, opciones } = comparar(ficha, seleccion, datos, entornoHoy)   // lib/comparar.ts
```

## Por pantalla

| Pantalla | Usa |
|---|---|
| Inicio | `FAMILIA_EJEMPLO`, `PROYECTOS_EJEMPLO`, `FICHA_VACIA` (`lib/ejemplo.ts`) |
| Mi familia | `faltantesMinimos`, `nuevoIntegrante`, `numeroOpcional` (`lib/validar-ficha.ts`); `buscarLugaresApi(texto)` → hasta 3 candidatos que la familia confirma |
| Proyectos | `datos.proyectos`; `alternarProyecto`, `filtrarPorComuna` (`lib/estado.ts`); `camara`, `limites` (`lib/mapa.ts`) |
| Ordenar proyectos | `ordenarProyectos(ficha, datos, entornoHoy, 'horas' \| 'costo')` (`lib/orden.ts`) → `puestos` ordenados y `sinDato` aparte; requiere casa y destinos (`faltantesMinimos`) |
| Comparar | `directoEntre(casa, destino)` (`lib/cliente.ts`) → recorridos cerca de ambos puntos; `datos.fuentes` para citar fuente y fecha; `hoy`, `opciones[i].escenario` (costos, horas, `eventos`, `entorno`, `faltan`), `.frase`, `.plantilla`; `pedirResumen(hoy, escenario)`; `pesos`, `metros` (`lib/formato.ts`); `avance` (`lib/carrera.ts`) |
| Qué hago ahora | `evaluarRequisitos(ficha)`, `AVISO_PRIORIDAD` (`lib/requisitos.ts`); `resumenServiu`, `urlServiu(location.origin, r)`, `qrSvg(url)` (`lib/ficha-serviu.ts`) |
| `/serviu` | `decodificar(location.hash.slice(3))`; si es `null`, avisar que el enlace no es válido |

## Voz y chat

1. `urlVoz()` (`lib/cliente.ts`) entrega la URL firmada o `null` si no hay voz: en ese caso, ofrecer el formulario.
2. Las herramientas de cliente del agente llaman a `aplicarHerramienta(ficha, { nombre, args })` (`lib/ficha.ts`) y devuelven `mensaje` al agente.
3. `fijar_lugar` solo después de que la familia confirme el candidato en pantalla.

| Herramienta a crear en ElevenLabs | Parámetros |
|---|---|
| `buscar_lugar` | `texto` → la app llama a `buscarLugaresApi`, muestra los candidatos y devuelve al agente un JSON con `nombre`, `lat` y `lon` (de `punto`) |
| `agregar_integrante` | `rol` (`trabajo` o `estudio`), `medio` (`auto` o `transporte`), `diasSemana`, `horaEntrada`, `horaSalida`, `puedeCambiarColegio` |
| `fijar_lugar` | `quien` (`hogar` o id del integrante), `nombre`, `lat`, `lon` |
| `fijar_gasto` | `viviendaActual`, `otros` |

Instrucciones del agente: español de Chile sin voseo; no pedir RUT, ClaveÚnica, nombres ni
dirección; no decir «calificas», «hay cupo» ni «te alcanza».

**Dictado opcional de datos de postulación.** Por defecto no pasan por el agente: el formulario «Tu subsidio» los pide. Si la persona marca, aparte, «Quiero dictar mis datos de postulación…» (consentimiento `dictado`, que además exige haber aceptado el de postulación), el contexto inicial se lo dice al agente y `fijar_postulacion` anota los 10 campos. Sin ese consentimiento la herramienta rechaza la llamada en el cliente aunque el agente la invoque. La herramienta y la regla del guion viven en la cuenta de ElevenLabs, no en el repo.

## Consentimientos

El agente no graba la voz (`record_voice` false) y ElevenLabs conserva las transcripciones 30 días (`retention_days`); ambos ajustes viven en la cuenta de ElevenLabs, no en el repo.

`lib/consentimiento.ts` y `lib/textos-datos.ts`. Cuatro consentimientos separados, sin marcar, guardados con fecha en el navegador: datos de postulación (antes de «Para postular»), enlace y QR (antes de generarlo) voz y chat (antes de empezar) y dictado de datos de postulación (casilla en «Tu subsidio»). Si cambia un texto, subir `VERSION_TEXTO`. «Tus datos» (pie de toda pantalla) explica qué se guarda y qué sale, y permite retirar cada uno y borrar todo.

## Textos obligatorios en pantalla

- Todo tiempo, distancia y costo es **estimado**; la nota sale de `notaTiempos(!!datos.red)` (`lib/formato.ts`). El transporte público usa la programación de DTPM (`lib/red.ts`, `public/data/red.json`); auto, caminata corta y distancias, línea recta.
- Dato ausente: «sin dato», nunca 0. Mostrar la lista `faltan`.
- `entorno.fueraDeRed`: sin paradero Red a 800 m; el costo y las horas en transporte salen «sin dato» y no hay horarios. No significa que no exista otro transporte.
- Recorridos directos: «pasan cerca de ambos puntos; confirma el sentido». `[]` = ninguno; `null` = sin dato.
- Cada dato se muestra con `datos.fuentes[...]` (nombre, enlace y fecha de consulta).
- Riesgo `[]`: «sin zona marcada en el plan regulador (no significa sin riesgo)»; `null`: «sin dato».
- Proyectos: «confirma disponibilidad con la inmobiliaria o el Serviu».
- Requisitos: mostrar cada estado con su `fuenteUrl`; nunca un veredicto global.
- Familia de ejemplo: es ficticia y su arriendo es un valor de ejemplo.
- QR: «quien escanee este código verá este resumen».
- Voz: «el audio pasa por ElevenLabs».

- Orden de proyectos: titular «según tiempo de viaje estimado» o «según gasto estimado en moverse», nunca «el mejor»; avisar cómo se estimó (`notaTiempos`). `sinDato` se muestra aparte, no al final como peor.

## Rutas

| Ruta | Respuesta | Sin llave o con el servicio caído |
|---|---|---|
| `GET /api/entorno?lat&lon` | `{paradero, metro, riesgo}`; 400 fuera de la RM | campos `null` |
| `GET /api/directo?lat&lon&dlat&dlon` | `{recorridos}`; 400 fuera de la RM | `null` |
| `GET /api/lugares?q` | `{candidatos}` | lista vacía |
| `POST /api/resumen {hoy, otro}` | `{texto, origen}` | plantilla |
| `GET /api/voz/sesion` | `{url}` | 503 o 502 |

Llaves en `.env` local y, al publicar, con `npx wrangler secret put NOMBRE`.

## Regenerar datos

```bash
python3 scripts/datos/salud.py && node scripts/datos/colegios.mjs && python3 scripts/datos/colegios.py
python3 scripts/datos/precios.py && python3 scripts/datos/proyectos.py
python3 scripts/datos/paraderos.py && python3 scripts/datos/proyectos.py
curl -o data/cache/gtfs.zip https://www.dtpm.cl/descargas/gtfs/GTFS_20261114_v2.zip
python3 scripts/datos/red.py && python3 scripts/datos/fuentes.py
```
