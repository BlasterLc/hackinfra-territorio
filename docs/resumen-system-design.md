# ¿Dónde puedo vivir?: resumen base para el system design

Estado del repo al 6-dic-2026 (madrugada), con tiempos de transporte sobre la red de DTPM. Hack Infra Futuro, track Sociedad,
Ciudades y Territorio. Entrega: domingo 6-dic, 13:00.

- Sitio publicado: <https://donde-puedo-vivir.donde-puedo-vivir.workers.dev> (incluye todas
  las pantallas descritas abajo).
- Maqueta de pantallas: <https://claude.ai/artifact/1v2XbgVzfqfKr5azyRxhF9>


## 1. Problema y usuario

Una familia que puede optar a vivienda con subsidio elige proyecto sin saber cómo cambiaría
su vida: gasto y tiempo en moverse, salud, colegios y riesgo. La app compara **«tu vida hoy»
con «tu vida en cada proyecto»** (hasta 3 proyectos DS19 de la Región Metropolitana).

- Usuaria principal: quien decide por la familia.
- Usuario secundario: el Serviu, que recibe una ficha resumida por QR.

## 2. Requisitos

**Funcionales:** ingresar la ficha familiar (formulario, voz o chat); elegir proyectos en mapa
o lista; comparar un día típico, costos, horas y entorno; revisar requisitos DS19; generar la
ficha para el Serviu.

**No funcionales y reglas:**
- El código calcula; el modelo solo redacta o recoge datos.
- Cada dato lleva fuente y fecha; cada estimación se marca.
- Dato ausente es «sin dato», nunca 0.
- Nunca afirmar «calificas», «hay cupo» ni «te alcanza».
- No pedir RUT, ClaveÚnica, nombres ni dirección escrita.
- Sin cuentas ni base de datos; la ficha, los proyectos y los consentimientos quedan en `localStorage`.
- Cuatro consentimientos separados (postulación, QR, voz y chat, dictado); los datos de postulación pasan por el agente solo si la persona acepta dictarlos.
- Al modelo del resumen solo viajan nombre del proyecto, costo y horas; las tipografías son propias, sin Google.
- Si un servicio externo falla, la app sigue sin ese dato.

**Fuera de alcance:** otras regiones, postulación en línea, WhatsApp, panel para Serviu o CChC,
precio de venta y cupos, DS49.

## 3. Arquitectura actual

```mermaid
flowchart LR
  subgraph Offline["Generación de datos (scripts/datos)"]
    F[Minvu, Minsal, Mineduc, Bencina en Línea, Croma, DTPM] --> J[public/data/*.json]
  end
  subgraph Navegador
    UI[React + MapLibre] --> L[lib/: cálculos puros]
    UI --> LS[(localStorage)]
  end
  subgraph CF["Cloudflare Workers"]
    A[Archivos estáticos]
    API["Rutas /api"]
  end
  J --> A --> UI
  UI --> API
  API --> CR[Croma: Red Movilidad]
  API --> MV[Minvu ArcGIS: riesgo]
  API --> VE[Velum: resumen]
  API --> EL[ElevenLabs: URL firmada]
  UI -- voz y chat --> EL
  UI --> OF[OpenFreeMap: mapa base]
```

Un solo despliegue: Vite + React + TypeScript, servido por un Worker.

## 4. Componentes

| Capa | Ubicación | Responsabilidad |
|---|---|---|
| Contrato | `lib/tipos.ts` | `Ficha`, `Proyecto`, `Entorno`, `Escenario`, `Requisito` |
| Cálculos | `lib/calculos.ts`, `geo.ts`, `comparar.ts`, `orden.ts`, `red.ts`, `config.ts` | Trayectos, costos, horas, eventos del día y orden de los 82 proyectos |
| Entorno | `lib/entorno.ts`, `croma.ts`, `riesgo.ts`, `lugares.ts`, `directo.ts` | Salud, colegios, paraderos, riesgo, búsqueda de lugares |
| Postulación | `lib/requisitos.ts`, `ficha-serviu.ts` | Requisitos DS19 y enlace con QR |
| Agente | `lib/ficha.ts`, `conversacion.ts` | Aplica y valida las herramientas de voz y chat |
| Textos de pantalla | `lib/dia.ts`, `tabla.ts`, `ranking-vista.ts`, `pasos.ts` | Línea del día, tabla, lista ordenada y siguientes pasos |
| Resumen | `lib/resumen.ts` | Plantilla; el modelo reescribe y se valida |
| Cliente | `lib/cliente.ts` | Acceso a datos estáticos y `/api` |
| Backend | `worker/` | Enrutado y secretos |
| Vista | `src/` | Pasos: inicio, tu subsidio, tu ficha, tu vida hoy, proyectos, comparar, mi perfil |

## 5. API

| Ruta | Entrada | Salida | Si falla |
|---|---|---|---|
| `GET /api/entorno` | `lat, lon` | `paradero, metro, riesgo` | campos `null`; 400 fuera de la RM |
| `GET /api/directo` | `lat, lon, dlat, dlon` | `recorridos` | `null`; 400 fuera de la RM |
| `GET /api/lugares` | `q` | hasta 3 `candidatos` | lista vacía |
| `POST /api/resumen` | `{hoy, otro}` | `{texto, origen}` | plantilla |
| `GET /api/voz/sesion` | ninguna | `{url}` | 503 o 502 |

## 6. Datos

| Archivo en `public/data` | Contenido | Tamaño aprox. |
|---|---|---|
| `proyectos.json` | 82 proyectos DS19 con entorno precalculado | 55 KB |
| `salud.json` | Establecimientos de salud RM (Minsal) | 70 KB |
| `colegios.json` | Colegios RM (Mineduc) | 456 KB |
| `precios.json` | Bencina y tarifas | < 1 KB |
| `red.json` | Recorridos y frecuencias de Red y Metro (GTFS de DTPM, 07:30 laboral) | 650 KB (200 KB comprimido) |
| `fuentes.json` | Nombre, enlace y fecha por fuente | 1,7 KB |

Se regeneran a mano con los scripts (comandos en `docs/conectar-vista.md`). Del hogar y los
destinos, el entorno se calcula en el navegador (salud, colegios) y en el Worker (paraderos,
riesgo).

## 7. Flujo principal

1. El navegador carga los JSON estáticos.
2. La familia declara primero sus datos de postulación («Tu subsidio») y ve su ficha para el Serviu; después llena su vida de hoy; los lugares se buscan en `/api/lugares` y se confirman.
3. Elige hasta 3 proyectos.
4. `entornoDe(hogar)` consulta `/api/entorno`; `comparar()` arma los escenarios en el navegador.
5. `/api/resumen` redacta; si el modelo inventa cifras o usa frases prohibidas, queda la plantilla.
6. La ficha para el Serviu viaja en el fragmento (`#d=`) del enlace: solo requisitos,
   proyectos y si hay subsidio sin aplicar.

## 8. Estado de implementación

| Pieza | Estado |
|---|---|
| Lógica en `lib/` y rutas `/api` | Hechas; 180 pruebas pasan |
| Despliegue en Cloudflare | Hecho |
| Mi ficha: lo guardado en el navegador, sin cuenta | Hecho |
| Requisitos según lo que comprueba el Serviu (subsidio previo, ahorro acreditado, propiedad, cédula, ClaveÚnica, Minvu Conecta) y hoja con valores para imprimir | Hecho |
| Inicio, formulario con búsqueda de lugares | Hechos |
| Proyectos con mapa y orden por tiempo o gasto | Hechos |
| Comparar: titular anual, un día hoy y allá, mapa 3D, tabla, fuentes | Hecho |
| Qué hago ahora: pasos, requisitos, QR, ruta `/serviu` con marca de prioridad | Hecho |
| Chat | Probado de principio a fin hasta confirmar un destino |
| Voz | Conecta y saluda; falta probar hablando con un micrófono real |
| Carrera de mañanas animada | Sin pantalla |

## 9. Límites y riesgos

| Tema | Consecuencia |
|---|---|
| Rutas públicas sin límite de uso | Cualquiera puede gastar créditos de Croma, Velum o ElevenLabs |
| Sin caché en el Worker (el diseño pedía guardar toda respuesta de Croma; solo lo hacen los scripts) | Cada consulta repetida vuelve a gastar y a esperar |
| Transporte público según programación de DTPM (vigente hasta el 31-12-2026) | Sin tráfico ni atrasos; la vuelta se supone igual a la ida; no contrastado con otro planificador; condiciones de uso del GTFS sin verificar. Auto y distancias, línea recta |
| Cobertura de transporte solo Red | Fuera de ella, costo y horas «sin dato» |
| Datos estáticos regenerados a mano | Pueden quedar desactualizados |
| Requisitos DS19 sin revisión legal | Se muestran sin veredicto global |
| Configuración del agente de voz fuera del repo | No es reproducible |
| Condiciones de uso de las fuentes sin verificar | Riesgo si el proyecto continúa |

## 10. Preguntas abiertas para el diseño

- ¿Objetivo de carga? Define caché (Cache API o KV) y límite de uso.
- ¿Habrá persistencia o seguimiento de casos para el Serviu? Cambia privacidad y requiere base de datos.
- ¿Más regiones o programas (DS49, DS1)? Cambia el modelo de datos y las fuentes de transporte.
- ¿Actualización automática de datos? Requiere tareas programadas y control de versiones.
- ¿Ruteo por calles para auto y caminata, y horario de vuelta propio?
