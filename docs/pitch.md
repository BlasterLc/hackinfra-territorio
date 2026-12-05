# Pitch: ¿Dónde puedo vivir?

Borrador para conversar. Las cifras y sus fuentes están en [datos/](datos/README.md).
El producto está definido en el [diseño](superpowers/specs/2026-12-05-donde-puedo-vivir-design.md);
este documento no lo cambia, solo arma el relato.

## La frase

**El subsidio paga la casa; la ubicación decide la vida. Le mostramos a cada familia cómo
cambiaría su vida en cada proyecto antes de elegir.**

## Guion en tres actos

1. **«La plata está, pero no llega».** Entre 2021 y 2026 quedaron 44.243 subsidios DS1 y DS49
   sin aplicar. Una persona contó al Minvu que en dos años solo encontró un proyecto en Los Ríos
   donde usar su DS1. Estimamos unos $734 mil millones en subsidios que no se han convertido
   en vivienda (supuesto: 400 UF por subsidio).
2. **«Dónde vives define tu vida».** El subsidio no dice cuánto vas a viajar, si tendrás
   consultorio o colegio cerca, ni si hay riesgo. Desde 2023, 27 de las 52 comunas de la RM
   no tienen ningún proyecto DS19 nuevo. (Demo: la familia de ejemplo compara dos proyectos.)
3. **«Lo hacemos entendible».** Un experimento en Chile mostró que una asistencia en línea
   subió el uso del subsidio en 31%. Nosotros le sumamos el territorio: tu vida hoy contra tu
   vida en cada proyecto, con cada cifra citada.

Cierre para la CChC: **un subsidio sin usar es una casa que no se construye y una familia que
sigue arrendando.**

## Cifras clave para las láminas

| Cifra | Tipo | Detalle |
|---|---|---|
| 44.243 subsidios sin aplicar (2021-2026) | Dato | [01](datos/01-subsidios-sin-aplicar.md) |
| ~$734 mil millones comprometidos que no son vivienda | Estimación | [02](datos/02-plata-que-pierde-el-estado.md) |
| 27 de 52 comunas de la RM sin proyecto DS19 nuevo desde 2023 | Cálculo (por verificar) | [05](datos/05-oferta-aplicable.md) |
| Con 1.100 UF alcanza para ~27 m² de departamento nuevo en Lampa | Cálculo | [05](datos/05-oferta-aplicable.md) |
| Casi 1 millón de hogares sin vivienda adecuada (CChC) | Dato del sponsor | [06](datos/06-familias-e-impacto.md) |
| +31% de uso del subsidio con asistencia en línea | Dato (experimento) | [06](datos/06-familias-e-impacto.md) |
| Solo 20 de 52 municipios de la RM con Minvu Conecta activo | Dato | [03](datos/03-congestion-municipal.md) |
| El Minvu movilizó 150 funcionarios voluntarios para orientar una entrega de subsidios | Dato | [03](datos/03-congestion-municipal.md) |

## Tres beneficiarios (visión; el MVP es el flujo de la familia)

| Quién | Dolor | Qué gana |
|---|---|---|
| **Familia** | Información dispersa; postula al programa equivocado o elige sin ver el costo de vivir lejos | Comparación clara de su vida hoy y en cada proyecto, con fuentes |
| **CChC y constructoras** | Hay 99.613 viviendas sin vender, pero no al precio ni donde buscan las familias con subsidio | Mapa de demanda revelada: dónde buscan y no encuentran (anónimo y agregado) |
| **Municipio y Estado** | La orientación depende de personas; subsidios que vencen sin usarse | Primera línea de atención, fichas de caso, alertas de vencimiento; sube la tasa de aplicación |

Para la lámina de la CChC se puede usar el mapa de comunas sin DS19 que sale de
[ds19-rm-desde-2023.csv](datos/ds19-rm-desde-2023.csv), sin construir otra pantalla.

## Cómo nos diferenciamos

| Existe | Qué hace | Qué le falta y ponemos nosotros |
|---|---|---|
| Nuevo Minvu Conecta | Registra y prioriza la demanda; requisitos y brechas de ahorro | No compara la vida de la familia en cada proyecto, no menciona el DS19, solo 20 de 52 municipios de la RM lo tienen activo. Derivamos a él |
| Buscador de BancoEstado | Proyectos con subsidio en un mapa, con precio en UF | No muestra traslados, salud, colegios ni riesgo; pide crear cuenta |
| Portal de oferta Minvu (DS1 tramos 2 y 3) | Lista viviendas con 150 UF adicionales | Igual: parte desde los proyectos, no desde la vida de la familia |

Detalle en [04-minvu-conecta.md](datos/04-minvu-conecta.md).

## Cómo le pega a la rúbrica

| Criterio | Peso | Qué mostrar |
|---|---|---|
| Impacto | 35% | Subsidios sin aplicar, la familia de ejemplo y la evidencia del experimento |
| Creatividad | 25% | Comparar vidas, no listar proyectos; complemento explícito de Minvu Conecta |
| Funcionalidad | 25% | El flujo completo en la URL pública, en vivo |
| Complejidad técnica | 15% | Cruce geográfico real, costos calculados en código, datos oficiales versionados, el modelo solo explica |

## Preguntas difíciles del jurado

- **¿Esto no lo hace Minvu Conecta?** Registra y prioriza; no compara la vida en cada proyecto,
  no incluye el DS19 y en la RM solo 20 de 52 municipios lo tienen. Derivamos a él.
- **¿Cómo saben que califico?** No lo decimos. Mostramos cada requisito con su fuente y si se
  cumple según lo que ingresaste.
- **¿Hay cupo en el proyecto?** No hay fuente abierta. Lo decimos en pantalla: «confirma con
  la inmobiliaria o el Serviu».
- **¿De dónde salen los $734 mil millones?** 44.243 subsidios por un promedio supuesto de 400 UF;
  el rango va de $495 mil millones a $1,1 billones.
- **¿Y los datos personales?** Quedan en el navegador; no pedimos RUT ni ClaveÚnica. A la
  industria solo llegarían datos agregados y anónimos, con consentimiento.

## Sponsors

| Sponsor | Uso | Estado |
|---|---|---|
| Croma | Paraderos, Metro y recorridos (Red Movilidad) | En el diseño |
| Velum Labs | Modelo abierto para la explicación | En el diseño |
| Firecrawl | Extraer requisitos DS19 desde minvu.gob.cl y ChileAtiende con su fuente | Propuesta |
| Mistral | Alternativa al modelo si Velum falla | Propuesta |
| ElevenLabs | Voz para adultos mayores | Fuera de alcance según el diseño; solo si el equipo cambia la decisión |
| CChC | Cifras del Balance de Vivienda en el pitch | Propuesta |
| Buk | Canal de negocio: beneficio para trabajadores | Solo lámina de modelo de negocio |

## Qué no decir

- «Calificas», «hay cupo» o «te alcanza» sin respaldo.
- «El Estado pierde plata»: decir «beneficio comprometido que no llega a ser casa».
- Cifras de atención municipal: no hay datos públicos.
- «No hay vivienda con subsidio en 27 comunas»: decir «ningún proyecto DS19 nuevo desde 2023».
