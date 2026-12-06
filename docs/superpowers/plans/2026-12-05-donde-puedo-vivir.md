# ¿Dónde puedo vivir? Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Una app pública donde una familia cuenta su situación (formulario, voz o chat) y compara su día hoy y en hasta 3 proyectos DS19 de la RM.

**Architecture:** App de una página en React, servida por un Worker de Cloudflare, sin base de datos. Scripts generan JSON estático en `public/data/`; los cálculos son funciones puras en `lib/`; las rutas de servidor solo hablan con Croma, Minvu, ElevenLabs y Velum. Los tres modos de ingreso llenan el mismo tipo `Ficha`.

**Tech Stack:** Vite 8, React 19, `@cloudflare/vite-plugin`, Wrangler 4, TypeScript estricto, Vitest 5, MapLibre GL 6 (fondo `https://tiles.openfreemap.org/styles/liberty`), `@elevenlabs/react` 1.x, `qrcode`, Python 3 (solo biblioteca estándar) y `node-unrar-js` para datos. Sin AWS.

Diagrama del flujo: `docs/diagramas/flujo-app.html`.

**Spec:** `docs/superpowers/specs/2026-12-05-donde-puedo-vivir-design.md`

## Quién hace qué

| Computador | Frente | Tareas | Rama | Archivos propios |
|---|---|---|---|---|
| A | Base, interfaz, comparación | A1 a A5 | `interfaz` (A1 va directo a `main`) | `src/` (salvo carpetas de C), `src/components/{mapa,formulario,comparacion}` |
| B | Datos, cálculos, requisitos | B1 a B4 | `datos` | `scripts/`, `public/data/`, `lib/{geo,calculos,entorno,requisitos}.ts`, `worker/rutas/entorno.ts` |
| C | Voz, chat, ficha Serviu | C1 a C5 | `voz` | `src/components/{voz,chat,serviu}`, `lib/{ficha,ficha-serviu}.ts`, `worker/rutas/{lugares,voz,resumen}.ts` |

**Para partir en cada computador:** clonar, copiar `.env` recibido en privado, `npm install`, abrir el agente y decir: «Lee el spec y el plan; ejecuta las tareas del frente X con superpowers:executing-plans».

## Horario (sábado 22:00 a domingo 13:00)

| Hora límite | Hito | Si no se cumple |
|---|---|---|
| 23:00 | A1 en `main`; B y C parten | B y C copian los tipos de este plan y siguen |
| 00:00 (+1 h tras partir C) | C1: prueba de voz decidida | La voz queda solo como narración |
| 03:00 | Flujo completo con familia de ejemplo en la URL pública | Aplicar el orden de recorte del spec |
| 07:00 | Transporte, salud, colegios, riesgo, ficha Serviu | Recortar |
| 11:00 | Código congelado | Solo arreglos que rompan la demo |
| 12:30 | Video, publicación en redes y entrega | |

## Global Constraints

- Código nuevo escrito durante el evento; no copiar código, reglas ni textos de Rumbo a Casa.
- Interfaz en español de Chile, sin voseo.
- Nunca pedir RUT, ClaveÚnica, nombres ni dirección escrita. Integrantes se llaman «Adulto 1», «Estudiante 1».
- Nunca afirmar «calificas», «hay cupo» ni «te alcanza». En proyectos: «confirma disponibilidad con la inmobiliaria o el Serviu».
- Dato ausente se muestra «sin dato», nunca 0. Toda estimación dice «estimado».
- Riesgo sin categorías: «sin zona marcada en el plan regulador (no significa sin riesgo)».
- El código calcula; ningún modelo calcula ni inventa cifras.
- Serviu: no decir que nos apoya ni que nos pidió algo.
- Llaves solo en `.env` (local) y como secretos del Worker (`npx wrangler secret put`), usadas solo en `worker/`: `CROMA_API_KEY`, `ELEVENLABS_API_KEY`, `ELEVENLABS_AGENT_ID`, `VELUM_API_KEY`, `VELUM_BASE_URL`, `VELUM_MODEL`.
- No guardar en el repo `MRUN` ni `RUT_SOSTENEDOR` de Mineduc.
- Créditos Croma y Firecrawl: toda consulta de script se cachea en `data/cache/` y no se repite.
- Firecrawl (`FIRECRAWL_API_KEY`, solo en scripts): solo páginas oficiales; se guarda URL y fecha y se revisa a mano. Nada de precios ni cupos de inmobiliarias.
- Commits pequeños, sin atribución a asistentes (nada de `Co-Authored-By` ni «Generated with»). `git pull --rebase` antes de subir; fusionar a `main` al terminar cada tarea.

## Review Focus

1. Familia sin integrantes, o integrante sin destino: la comparación muestra «sin dato» y dice qué falta (B1).
2. Tarifa o bencina sin valor verificado: costo `null` con motivo, nunca 0 (B1).
3. Croma o Minvu caídos o sin créditos: las rutas responden con `null` y la app sigue (B3, C2).
4. Lugar dicho ambiguo, vacío o fuera de la RM: no se fija solo; se pide confirmar (C2).
5. Turno que cruza medianoche (entrada 00:10): la hora de salida es del día anterior, «23:40» (B1).

---

## Frente A

### Task A1: Base del proyecto y contrato común (bloquea a B y C)

**Files:** Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `wrangler.jsonc`, `index.html`, `src/{main.tsx,App.tsx}`, `worker/{index,env}.ts`, `worker/rutas/{entorno,lugares,voz,resumen}.ts`, `lib/tipos.ts`, `lib/config.ts`, `lib/ejemplo.ts`, `public/data/proyectos.json`, `public/data/precios.json`, `.env.example`. Test: `tests/contrato.test.ts`, `tests/worker.test.ts`

**Rutas (contrato):** `worker/env.ts` exporta `Env` (las llaves, todas opcionales) y `type Ruta = (req: Request, env: Env) => Promise<Response>`. `worker/index.ts` reparte `/api/entorno`, `/api/lugares`, `/api/voz/sesion` y `/api/resumen`; cada archivo de `worker/rutas/` exporta por defecto una `Ruta` que parte respondiendo 501. B y C solo editan sus archivos de ruta.

**Interfaces — Produces** (`lib/tipos.ts`, primer commit, antes del resto):

```ts
export type Punto = { lat: number; lon: number }
export type Medio = 'auto' | 'transporte'
export type Integrante = { id: string; etiqueta: string; rol: 'trabajo' | 'estudio'
  destino: Punto | null; destinoNombre: string | null; diasSemana: number; medio: Medio
  horaEntrada: string; horaSalida: string; puedeCambiarColegio: boolean }  // horas 'HH:MM'
export type Ficha = { hogar: Punto | null; hogarNombre: string | null; integrantes: Integrante[]
  gastos: { viviendaActual: number | null; otros: number | null; rendimientoKmL: number | null }
  viviendaPorProyecto: Record<string, number | null>
  postulacion: { tramoRSH: number | null; ahorroUF: number | null; subsidioSinAplicar: boolean | null } }
export type Establecimiento = { nombre: string; tipo: string; publico: boolean; punto: Punto }
export type Colegio = { nombre: string; pago: string; gratuito: boolean | null; punto: Punto }
export type Entorno = {
  salud: { nombre: string; tipo: string; publico: boolean; metros: number } | null
  colegios1km: { total: number; gratuitos: number } | null
  colegioCercano: { nombre: string; pago: string; punto: Punto; metros: number } | null
  paradero: { nombre: string; metros: number; recorridos: string[] } | null
  metro: { nombre: string; metros: number } | null
  riesgo: string[] | null }               // [] = sin zona marcada; null = sin dato
export type Proyecto = { id: string; nombre: string; comuna: string; punto: Punto; anio: number
  estadoObra: string; viviendas: number; tipoVivienda: string; entorno: Entorno }
export type Precios = { bencinaClpL: number | null; tarifaClp: number | null; fecha: string; fuentes: string[] }
export type Trayecto = { km: number; minutos: number; modo: 'pie' | 'auto' | 'transporte' }
export type Evento = { hora: string; texto: string; integranteId: string }
export type Escenario = { id: string; nombre: string; costoMoverseMes: number | null; viviendaMes: number | null
  totalMes: number | null; kmSemana: number | null; horasMes: number | null
  eventos: Evento[]; entorno: Entorno | null; faltan: string[] }
export type Requisito = { id: string; texto: string; fuenteUrl: string
  estado: 'cumple' | 'no_cumple' | 'falta_dato' | 'revisar' }
export type PropsEntrada = { ficha: Ficha; onCambio: (f: Ficha) => void; onConfirmar: () => void }
```

`lib/config.ts` exporta `CONFIG`: `FACTOR_CALLE 1.3`, `VELOCIDAD_KMH {pie: 4.5, auto: 25, transporte: 16}`, `CAMINABLE_M 1000`, `ESPERA_TRANSPORTE_MIN 10`, `SEMANAS_MES 4.33`, `SEMANAS_ANIO 48`, `RENDIMIENTO_KM_L 12`, `HORAS_JORNADA 8`.

`lib/ejemplo.ts` exporta `FICHA_VACIA: Ficha`, `FAMILIA_EJEMPLO: Ficha` (hogar `{lat:-33.4255, lon:-70.7440}` «Cerro Navia»; «Adulto 1» trabaja en Santiago centro `{-33.4430,-70.6540}`, 5 días, transporte, 08:30-18:00; «Estudiante 1», 5 días, transporte, 08:00-15:30, puede cambiar; vivienda actual 300000, marcada en pantalla como ejemplo) y `PROYECTOS_EJEMPLO = ['191127','191199']`.

`proyectos.json` inicial: `Proyecto[]` con `191127` Andes Quilicura III (`-33.374751,-70.730272`, 2025, Sin inicio, 287, Departamento) y `191199` Los Suspiros 1 (`-33.625746,-70.689470`, 2025, Sin inicio, 300, Departamento), entorno con todos los campos `null`. `precios.json`: ambos precios `null`.

- [ ] **Step 1:** Escribir `lib/tipos.ts` tal como arriba, commit y push a `main`; avisar a B y C.
- [ ] **Step 2:** Test

```ts
test('la familia de ejemplo y sus proyectos existen', () => {
  expect(FAMILIA_EJEMPLO.integrantes).toHaveLength(2)
  const ids = (proyectos as Proyecto[]).map(p => p.id)
  for (const id of PROYECTOS_EJEMPLO) expect(ids).toContain(id)
})
```
- [ ] **Step 3:** Instalar `react react-dom maplibre-gl` y de desarrollo `vite @vitejs/plugin-react @cloudflare/vite-plugin wrangler typescript vitest @types/react @types/react-dom @types/node`; scripts `dev`, `build`, `test`, `deploy`. Crear archivos.
- [ ] **Step 4:** `npm test` pasa y `npm run build` termina sin errores.
- [ ] **Step 5:** Commit y push a `main`. Con la sesión iniciada por el dueño (`npx wrangler login`), `npm run deploy` y comprobar que la URL pública carga.

### Task A2: Flujo, estado y proyectos

**Files:** Create: `lib/estado.ts`, `src/components/mapa/Mapa.tsx`, `src/components/mapa/ListaProyectos.tsx`; Modify: `src/App.tsx`. Test: `tests/estado.test.ts`

**Interfaces — Produces:** `type Paso = 'modo'|'ficha'|'proyectos'|'comparar'|'siguiente'`; `alternarProyecto(sel: string[], id: string): string[]` (máximo 3); `cargarFicha(texto: string | null): Ficha`; `<Mapa puntos={{id,punto,etiqueta}[]} seleccion={string[]} onElegir={(id)=>void} onClicMapa={(p:Punto)=>void} vista?={'2d'|'3d'} centro?={Punto}/>`; `lib/mapa.ts`: `camara(vista: '2d'|'3d'): { pitch: number; bearing: number; zoom: number }` (3d: 60, -20, 15.6; 2d: 0, 0, 10). El 3D usa la capa `building-3d` del estilo.

- [ ] **Step 1:** Tests: `alternarProyecto(['a','b','c'],'d')` → `['a','b','c']`; `alternarProyecto(['a'],'a')` → `[]`; `cargarFicha('basura')` y `cargarFicha(null)` → igual a `FICHA_VACIA`.
- [ ] **Step 2:** Verlos fallar. **Step 3:** Implementar; ficha persistida en `localStorage`. Pantalla inicial con «Hablando», «Chateando», «Formulario» y «familia de ejemplo» (salta a comparar). Lista con filtro por comuna y el aviso de disponibilidad.
- [ ] **Step 4:** `npm test` pasa; en el navegador, elegir 2 proyectos en mapa y lista. **Step 5:** Commit.

### Task A3: Formulario por niveles

**Files:** Create: `src/components/formulario/Formulario.tsx`, `lib/validar-ficha.ts`. Test: `tests/validar-ficha.test.ts`

**Interfaces — Consumes:** `PropsEntrada`, `Mapa`. **Produces:** `faltantesMinimos(f: Ficha): string[]`; `<Formulario {...PropsEntrada}/>`.

- [ ] **Step 1:** Tests: `faltantesMinimos(FICHA_VACIA)` contiene `'dónde viven'` y `'al menos un integrante'`; con `FAMILIA_EJEMPLO` y el estudiante sin destino contiene `'destino de Estudiante 1'`.
- [ ] **Step 2:** Ver fallar. **Step 3:** Implementar. Punto marcado en el mapa; gastos y postulación plegados como opcionales; vivienda por proyecto con «no sé todavía» (`null`); interruptor «podría cambiar a un colegio cercano».
- [ ] **Step 4:** `npm test` pasa; completar el mínimo en un teléfono en menos de un minuto. **Step 5:** Commit.

### Task A4: Comparación y «un día en tu nueva vida»

**Files:** Create: `src/components/comparacion/{UnDia,Tabla,Comparacion}.tsx`, `lib/formato.ts`. Test: `tests/formato.test.ts`

**Interfaces — Consumes:** `escenario`, `diferenciaAnual` (B1), `entornoBasico` (B2), `/api/entorno` (B3). Hasta que existan, usar `Escenario` fijos del mismo tipo. **Produces:** `pesos(n: number | null): string`; `metros(n: number | null): string`; `fraseAnual(d: {horas:number; jornadas:number} | null): string`.

- [ ] **Step 1:** Tests: `pesos(null)` → `'sin dato'`; `pesos(112000)` → `'$112.000'`; `metros(1800)` → `'1,8 km'`; `metros(350)` → `'350 m'`; `fraseAnual({horas:160,jornadas:20})` → `'160 horas más al año viajando: 20 jornadas de 8 horas'`; con `horas:-160` empieza con `'160 horas menos'`; `fraseAnual(null)` → `'sin dato'`.
- [ ] **Step 2:** Ver fallar. **Step 3:** Implementar la línea de tiempo con selector Hoy/proyecto arriba y la tabla del spec debajo, con fuentes y fecha, lista de `faltan` y los avisos obligatorios. Mapa en 3D que vuela entre «hoy» y cada proyecto, botón 2D/3D y pilar de color sobre el proyecto.
- [ ] **Step 4:** `npm test` pasa; familia de ejemplo de punta a punta en la URL pública. **Step 5:** Commit.

### Task A5: Carrera de mañanas (solo tras el flujo completo)

**Files:** Create: `src/components/comparacion/Carrera.tsx`, `lib/carrera.ts`. Test: `tests/carrera.test.ts`

**Interfaces — Produces:** `avance(minutosViaje: number, minutoActual: number): number` en `[0,1]`.

- [ ] **Step 1:** Tests: `avance(40,10)` → `0.25`; `avance(40,90)` → `1`; `avance(0,0)` → `1`.
- [ ] **Step 2:** Ver fallar. **Step 3:** Dos marcadores sobre líneas rectas hogar-destino del mismo integrante, mismo reloj, rótulo «estimado».
- [ ] **Step 4:** `npm test` pasa y se ve en la demo. **Step 5:** Commit.

## Frente B

### Task B1: Geografía y cálculos

**Files:** Create: `lib/geo.ts`, `lib/calculos.ts`. Test: `tests/calculos.test.ts`

**Interfaces — Produces:**
- `distanciaMetros(a: Punto, b: Punto): number` (haversine, R = 6371000)
- `trayecto(o: Punto, d: Punto, medio: Medio): Trayecto` — distancia de calle = línea × `FACTOR_CALLE`; si ≤ `CAMINABLE_M`, `modo:'pie'`; transporte suma la espera
- `salidaPara(horaEntrada: string, minutos: number): string` — redondea minutos hacia arriba
- `escenario(ficha: Ficha, destino: { id: 'hoy'; entorno: Entorno | null } | Proyecto, precios: Precios): Escenario`
- `diferenciaAnual(hoy: Escenario, otro: Escenario): { horas: number; jornadas: number; clp: number | null } | null`

Reglas: viajes al mes = 2 × días × `SEMANAS_MES`. Pie cuesta 0. Auto = km / rendimiento (o el por defecto) × bencina. Transporte = viajes × tarifa. En un proyecto, el estudiante con `puedeCambiarColegio` va a `entorno.colegioCercano.punto` si existe. Horas al año = Δ horasMes / `SEMANAS_MES` × `SEMANAS_ANIO`. `totalMes` suma solo lo que tiene dato (movilidad, vivienda, otros) y `faltan` nombra el resto.

- [ ] **Step 1:** Tests (A `{-33.45,-70.65}`, B `{-33.46,-70.65}`, C `{-33.455,-70.65}`; `f1` = hogar A, un integrante a B, 5 días, auto, entrada 08:00, rendimiento 12; bencina 1500, tarifa 800):

```ts
expect(distanciaMetros(A, B)).toBeCloseTo(1111.95, 0)
expect(trayecto(A, B, 'auto').km).toBeCloseTo(1.4455, 3)
expect(trayecto(A, B, 'transporte').minutos).toBeCloseTo(15.42, 1)
expect(trayecto(A, C, 'auto')).toMatchObject({ modo: 'pie' })
expect(trayecto(A, C, 'auto').minutos).toBeCloseTo(9.64, 1)
expect(salidaPara('08:00', 15.42)).toBe('07:44')
expect(salidaPara('00:10', 30)).toBe('23:40')
expect(escenario(f1, hoy, precios).costoMoverseMes).toBeCloseTo(7824, -1)
expect(escenario(f1, hoy, precios).kmSemana).toBeCloseTo(14.455, 2)
const t = escenario(f1transporte, hoy, precios)
expect(t.costoMoverseMes).toBeCloseTo(34640, -1)
expect(t.horasMes).toBeCloseTo(11.13, 1)
const sinTarifa = escenario(f1transporte, hoy, { ...precios, tarifaClp: null })
expect(sinTarifa.costoMoverseMes).toBeNull()
expect(sinTarifa.faltan).toContain('tarifa de transporte')
const vacia = escenario(FICHA_VACIA, hoy, precios)
expect(vacia).toMatchObject({ costoMoverseMes: null, horasMes: null, totalMes: null })
expect(vacia.faltan).toContain('integrantes con destino')
expect(diferenciaAnual({ ...t, horasMes: 10 }, { ...t, horasMes: 24.4333 }))
  .toMatchObject({ horas: 160, jornadas: 20 })
```
Agregar: integrante sin destino entre otros con destino → sus cifras no se suman y `faltan` contiene `'destino de <etiqueta>'`; estudiante con colegio cercano usa ese destino en proyecto y el original en `hoy`.
- [ ] **Step 2:** `npm test` falla. **Step 3:** Implementar. Cada integrante genera dos `Evento` (salida de casa y regreso). **Step 4:** Pasa. **Step 5:** Commit y avisar a A.

### Task B2: Datos estáticos

**Files:** Create: `scripts/datos/{proyectos,salud,precios}.py`, `scripts/datos/colegios.mjs`, `scripts/datos/colegios.py`, `lib/entorno.ts`, `public/data/{salud,colegios}.json`; Modify: `public/data/{proyectos,precios}.json`. Test: `tests/datos.test.ts`

**Interfaces — Produces:** `entornoBasico(p: Punto, datos: { salud: Establecimiento[]; colegios: Colegio[] }): Pick<Entorno,'salud'|'colegios1km'|'colegioCercano'>`.

Fuentes (comprobadas):
- Proyectos: `https://geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS19/MapServer/0/query`, `where=REGION LIKE '%Metropolitana%' AND AGNO_DECLA>=2023`, `outSR=4326`; `id` = `COD_PROY`. Son 82.
- Riesgo: `.../IPT/IPT_AREA_RIESGO/MapServer/0/query` con `geometry=lon,lat`, `geometryType=esriGeometryPoint`, `inSR=4326`, `spatialRel=esriSpatialRelIntersects`, campo `CAT` (vacíos se ignoran). Probar también la capa 2; si falla, anotarlo en `fuentes`.
- Salud: `https://www.minsal.cl/wp-content/uploads/2026/08/ESTABLECIMIENTOS_12062026_DES.zip` (leer el DBF en UTF-8; `LATITUD`, `LONGITUD`, `TIPO`, `PRESTADOR`; RM). Solo CESFAM, CECOSF, SAPU, SAR, Posta de Salud Rural y Hospital.
- Colegios: `https://datosabiertos.mineduc.cl/wp-content/uploads/2026/12/Directorio-EE-oficial-2026.rar` (`.mjs` descomprime con `node-unrar-js`; CSV `;`; `COD_REG_RBD=13`, `ESTADO_ESTAB=1`; coordenadas con coma y espacios; `PAGO_MENSUAL`: `GRATUITO` → `true`, `SIN INFORMACION` → `null`, resto `false`).
- Bencina: `https://api.bencinaenlinea.cl/api/busqueda_estacion_filtro` (respuesta comprimida; mediana de Gasolina 93 en la RM, ignorando precios nulos o 0).
- Tarifa: leer con Firecrawl la página oficial de Red Movilidad, verificar a mano y poner la URL en `fuentes`; si no se verifica, `null`.

- [ ] **Step 1:** Tests: `proyectos.length >= 80`; ids únicos; contiene `191127` y `191199`; todo punto dentro de lat `[-34.3,-32.9]`, lon `[-71.7,-69.8]`; `colegios.length > 3000`; `JSON.stringify(colegios)` no contiene `MRUN` ni `RUT`; `entornoBasico(A, {salud:[],colegios:[]})` → `{salud:null, colegios1km:null, colegioCercano:null}`; con un colegio gratuito a 500 m → `colegios1km` `{total:1,gratuitos:1}`.
- [ ] **Step 2:** Fallan. **Step 3:** Implementar scripts (descargas en `data/cache/`, ignorada en git) y `entorno.ts`; `proyectos.py` rellena `entorno` de cada proyecto con la misma lógica de 1 km. **Step 4:** Correr scripts; tests pasan. **Step 5:** Commit y fusionar a `main`.

### Task B3: Transporte y riesgo

**Files:** Create: `scripts/datos/paraderos.py`, `lib/croma.ts`; Modify: `worker/rutas/entorno.ts`, Modify: `public/data/proyectos.json`. Test: `tests/croma.test.ts`

**Interfaces — Produces:** `paraderosCerca(p: Punto, fetcher?: typeof fetch): Promise<Pick<Entorno,'paradero'|'metro'>>`; `GET /api/entorno?lat&lon` → `{paradero, metro, riesgo}`; fuera del rectángulo de la RM → 400.

Croma: `POST https://api.croma.run/cl/red-movilidad/stops-search/v1`, `Authorization: Bearer`, cuerpo `{latitude, longitude, radius_m, per_page, kind}`; respuesta `data.stops[]` con `name`, `distance_m`, `route_codes`. Paradero: radio 800; Metro: `kind:'station'`, radio 3000.

- [ ] **Step 1:** Tests con `fetcher` falso: respuesta con un paradero a 183 m y recorrido `G32` → `paradero {metros:183, recorridos:['G32']}`; respuesta 401 o error de red → `{paradero:null, metro:null}`; lista vacía → `null`.
- [ ] **Step 2:** Fallan. **Step 3:** Implementar. El script recorre los 82 proyectos (hasta 2 consultas cada uno), cachea y rellena `paradero`, `metro` y `riesgo`. **Step 4:** Pasan; `proyectos.json` con paraderos. **Step 5:** Commit y fusionar.

### Task B4: Requisitos DS19

**Files:** Create: `lib/requisitos.ts`, `docs/datos/requisitos-ds19.md`. Test: `tests/requisitos.test.ts`

**Interfaces — Produces:** `evaluarRequisitos(f: Ficha): Requisito[]`; `AVISO_PRIORIDAD: { texto: string; fuenteUrl: string }`.

- [ ] **Step 1:** Leer con Firecrawl la fuente oficial (minvu.gob.cl DS19 y la Res. Ex. 1.824, enlace en `docs/datos/01`) y anotar en `requisitos-ds19.md` cada requisito con cita textual y URL. Lo que no se pueda leer no se codifica: queda como `revisar` con enlace.
- [ ] **Step 2:** Tests: toda `fuenteUrl` empieza con `https://`; con `FICHA_VACIA` ningún requisito está en `cumple`; ningún `texto` contiene «calificas»; la función no devuelve veredicto global.
- [ ] **Step 3:** Ver fallar, implementar solo lo anotado en el Step 1, agregar un test por cada regla numérica con su valor límite. **Step 4:** Pasan. **Step 5:** Commit y fusionar.

## Frente C

### Task C1: Prueba de voz (descartable, máximo 1 hora)

- [ ] **Step 1:** Reclamar ElevenLabs, crear un agente en español con la herramienta de cliente `fijar_lugar` y probarlo desde una página mínima con `useConversation` de `@elevenlabs/react` (revisar la documentación vigente: https://elevenlabs.io/docs/eleven-agents/libraries/react).
- [ ] **Step 2:** Criterio de paso, con ruido real y audífonos: entiende «cerca del metro La Cisterna» y dos integrantes en 3 de 4 intentos y llama a la herramienta. Confirmar además si el agente sirve en modo solo texto.
- [ ] **Step 3:** Avisar al equipo el resultado. No subir el código de la prueba.

### Task C2: Herramientas comunes y búsqueda de lugares

**Files:** Create: `lib/ficha.ts`, `lib/lugares.ts`; Modify: `worker/rutas/lugares.ts`. Test: `tests/ficha.test.ts`

**Interfaces — Produces:** `type Llamada = { nombre: 'agregar_integrante'|'fijar_lugar'|'fijar_gasto'|'fijar_postulacion'; args: Record<string, unknown> }`; `aplicarHerramienta(f: Ficha, c: Llamada): { ficha: Ficha; mensaje: string; ok: boolean }`; `buscarLugares(q: string, fetcher?: typeof fetch): Promise<{ nombre: string; punto: Punto }[]>` (máximo 3, misma ruta de Croma con `query`); `GET /api/lugares?q=` → `{candidatos}`.

Args: `agregar_integrante {rol, medio, diasSemana, horaEntrada, horaSalida}` (etiqueta automática «Adulto N» o «Estudiante N»); `fijar_lugar {quien:'hogar'|integranteId, nombre, lat, lon}` (solo tras confirmación en pantalla); `fijar_gasto {viviendaActual?, otros?}`; `fijar_postulacion {tramoRSH?, ahorroUF?, subsidioSinAplicar?}`.

- [ ] **Step 1:** Tests: dos `agregar_integrante` de trabajo → «Adulto 1», «Adulto 2»; `diasSemana: 9` → `ok:false` y ficha igual; `fijar_lugar` con lat `-20` → `ok:false`; `integranteId` inexistente → `ok:false`; gasto negativo → `ok:false`; `buscarLugares('')` → `[]` sin llamar a `fetcher`; error de Croma → `[]`.
- [ ] **Step 2:** Fallan. **Step 3:** Implementar. **Step 4:** Pasan. **Step 5:** Commit y fusionar.

### Task C3: Voz y chat

**Files:** Create: `src/components/voz/Voz.tsx`, `src/components/chat/Chat.tsx`, `src/components/voz/ResumenFicha.tsx`; Modify: `worker/rutas/voz.ts`. Test: `tests/voz.test.ts`

**Interfaces — Consumes:** `PropsEntrada`, `aplicarHerramienta`, `/api/lugares`. **Produces:** `<Voz/>`, `<Chat/>` con `PropsEntrada`; `GET /api/voz/sesion` → `{url}` firmada, 503 si faltan llaves.

- [ ] **Step 1:** Test: la ruta sin `ELEVENLABS_API_KEY` responde 503.
- [ ] **Step 2:** Falla. **Step 3:** Implementar: herramientas de cliente que llaman a `aplicarHerramienta`; lugares con candidatos y botón «¿Es aquí?»; ficha visible llenándose; aviso «el audio pasa por ElevenLabs»; botón para cambiar a formulario sin perder datos. Chat: mismo agente en modo texto según C1; si no sirve, recortar el chat antes que seguir. El agente no pide RUT ni nombres.
- [ ] **Step 4:** Test pasa; conversación completa en la URL pública. **Step 5:** Commit y fusionar.

### Task C4: Ficha para el Serviu con QR

**Files:** Create: `lib/ficha-serviu.ts`, `src/components/serviu/{FichaServiu,PaginaServiu}.tsx`. Test: `tests/ficha-serviu.test.ts`

**Interfaces — Consumes:** `evaluarRequisitos`, `AVISO_PRIORIDAD` (B4). **Produces:** `type ResumenServiu = { v: 1; requisitos: { id: string; estado: Requisito['estado'] }[]; proyectos: string[]; subsidioSinAplicar: boolean | null }`; `codificar(r: ResumenServiu): string`; `decodificar(s: string): ResumenServiu | null`; `<FichaServiu ficha seleccion/>`.

- [ ] **Step 1:** Tests: `decodificar(codificar(r))` igual a `r`; `decodificar('basura')` → `null`; `Object.keys(decodificar(codificar(r))!)` es exactamente `['v','requisitos','proyectos','subsidioSinAplicar']`, aunque `r` traiga `hogar`.
- [ ] **Step 2:** Fallan. **Step 3:** Implementar. Datos en el fragmento `/serviu#d=` (no llega al servidor), QR con `qrcode`, versión imprimible, enlace a Minvu Conecta y aviso: «quien escanee este código verá este resumen».
- [ ] **Step 4:** Pasan; escanear con un teléfono. **Step 5:** Commit y fusionar.

### Task C5: Resumen en lenguaje simple (y audio si sobra tiempo)

**Files:** Create: `lib/resumen.ts`; Modify: `worker/rutas/resumen.ts`. Test: `tests/resumen.test.ts`

**Interfaces — Produces:** `resumenPlantilla(hoy: Escenario, otro: Escenario): string`; `cifrasValidas(texto: string, permitido: string): boolean` (todo número de `texto` aparece en `permitido`); `frasesValidas(texto: string): boolean` (falso si contiene «calificas», «hay cupo» o «te alcanza», sin distinguir mayúsculas); `POST /api/resumen {hoy, otro}` → `{texto, origen:'modelo'|'plantilla'}`.

- [ ] **Step 1:** Tests: plantilla con `costoMoverseMes:null` contiene «sin dato» y no «$0»; `cifrasValidas('gastas 500','gastas 300')` → `false`; `frasesValidas('Sí, CALIFICAS')` → `false`; `frasesValidas('gastas 300')` → `true`; sin llave de Velum la ruta devuelve `origen:'plantilla'`.
- [ ] **Step 2:** Fallan. **Step 3:** El modelo solo reescribe la plantilla; si `cifrasValidas` o `frasesValidas` fallan o hay error, se usa la plantilla. Modelo: Inkling 2 Mini, con límite de tokens de salida y tiempo máximo. Audio con ElevenLabs del mismo texto, pregenerado para la familia de ejemplo. **Step 4:** Pasan. **Step 5:** Commit y fusionar.

## Cierre (todos, desde las 09:00)

### Task Z: Integración y entrega

- [ ] A conecta `Voz`, `Chat`, `FichaServiu` y el resumen en `src/App.tsx`, y la ruta `/serviu` con `PaginaServiu`.
- [ ] `npm test` y `npm run build` limpios en `main`.
- [ ] Recorrido del criterio de término del spec en teléfono y computador, sobre la URL pública.
- [ ] README: problema, solución, fuentes con fecha, cómo ejecutar.
- [ ] Corregir `docs/pitch.md`: no sumar mejoramiento a «subsidios de vivienda sin aplicar»; la meta de 400 mil incluye mejoramientos; Minvu Conecta: «acceso activo», no «uso»; quitar «avisamos llamados vigentes»; verificar a mano las ausencias de BancoEstado.
- [ ] Preguntar a la organización forma de entrega, duración del pitch y reglas de código previo (cuanto antes).
- [ ] Video de respaldo, publicación en redes y entrega antes de las 12:30.
