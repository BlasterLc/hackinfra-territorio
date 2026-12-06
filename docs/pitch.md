# Pitch: ¿Dónde puedo vivir?

Borrador. Enfoque acordado el 5-dic: **descongestionar y optimizar los sistemas actuales**
(Minvu, Serviu y municipios) frente al problema habitacional, con las cifras más grandes que
podamos respaldar. Cifras y fuentes en [datos/](datos/README.md); el producto, en el
[diseño](superpowers/specs/2026-12-05-donde-puedo-vivir-design.md).

## La frase

**No te mostramos casas: te mostramos tu vida en cada casa. Y la familia llega al Serviu con
el trabajo hecho.**

## Guion en tres actos

1. **«El sistema está atascado».** Hay más de 1,7 millones de requerimientos de vivienda, según
   el Minvu. Y aun así, casi 100 mil subsidios ya otorgados no se han ejecutado: 44.243 para
   comprar o construir (DS1 y DS49) y 54.342 de mejoramiento. Con la misma plata que en 2017,
   hoy alcanza para la mitad de los subsidios. Cada subsidio sin usar es una familia que sigue
   esperando.
2. **«Nadie le muestra a la familia dónde vivir».** Minvu Conecta te dice a qué programa
   postular. El banco te muestra proyectos para darte un crédito. Nadie te muestra cómo sería tu
   vida en cada opción. Y la orientación cae en personas: el Minvu tuvo que movilizar 150
   funcionarios voluntarios para orientar una sola entrega de subsidios, y solo 20 de 52
   municipios de la RM usan Minvu Conecta.
3. **«Descongestionamos».** (Demo: un día en tu nueva vida.) La familia cuenta su situación
   hablando, escribiendo o en un formulario; ve su día hoy y en cada proyecto; y sale con una
   ficha para el Serviu con lo que cumple y lo que le falta. El Serviu atiende casos, no
   preguntas.

Cierre: **antes de construir 400 mil viviendas más, hagamos que se usen los subsidios que ya
existen.**

## Cifras grandes para las láminas

| Cifra | Tipo | Detalle |
|---|---|---|
| **1,7 millones** de requerimientos de vivienda | Dato (Minvu, sep-2026) | [08](datos/08-serviu-y-minvu.md) |
| **Casi 1 millón** de hogares sin vivienda adecuada | Dato (CChC, sponsor) | [06](datos/06-familias-e-impacto.md) |
| **~2,5 millones** de hogares sin casa propia | Cálculo (Censo) | [06](datos/06-familias-e-impacto.md) |
| **Casi 100 mil** subsidios otorgados sin ejecutar | Suma nuestra (Minvu, sep-2026) | [08](datos/08-serviu-y-minvu.md) |
| **~$734 mil millones** en subsidios de vivienda sin aplicar | Estimación (400 UF c/u) | [02](datos/02-plata-que-pierde-el-estado.md) |
| La plata para subsidios rinde **la mitad** que en 2017 | Dato (Minvu) | [08](datos/08-serviu-y-minvu.md) |
| **68.032** viviendas con subsidio asignado y obras por iniciar | Dato (Minvu) | [08](datos/08-serviu-y-minvu.md) |
| Pagos de subsidios que pueden tardar **más de 8 años** | Dato (LyD) | [08](datos/08-serviu-y-minvu.md) |
| **2,5 millones** de registros en Minvu Conecta; solo **20 de 52** municipios RM lo usan | Dato (Minvu) | [08](datos/08-serviu-y-minvu.md) |
| **99.613** viviendas nuevas sin vender | Dato (Gobierno) | [05](datos/05-oferta-aplicable.md) |
| **197** campamentos con **16.799** hogares en la RM; 6 comunas con campamentos y sin oferta subsidiada nueva | Dato y cálculo (catastro Minvu 2026) | [07](datos/07-comunas-rm.md) |
| **+31%** de uso del subsidio con asistencia en línea | Dato (experimento Dipres) | [06](datos/06-familias-e-impacto.md) |

## Qué descongestiona en cada actor

| Actor | Hoy | Con nosotros |
|---|---|---|
| **Familia** | Información dispersa; elige sin ver el costo de vivir lejos | Su día hoy y en cada proyecto, con fuentes, sin cuenta ni RUT |
| **Serviu** | Atiende preguntas repetidas; cupos que se llenan por llamados; pagos atrasados | Recibe una ficha con requisitos y faltantes; avisamos prioridad y llamados vigentes |
| **Minvu** | Minvu Conecta orienta el programa, no el lugar; mide demanda, no necesidad | Derivamos a Minvu Conecta y mostramos demanda revelada por comuna (visión) |
| **Municipio** | Oficina de vivienda saturada; solo 20 de 52 en la RM con Minvu Conecta | Primera línea de atención sin convenio |
| **CChC** | No sabe dónde buscan las familias con subsidio | Mapa de brechas: dónde hay campamentos y no hay oferta (visión) |

## Cómo nos diferenciamos

Detalle en la carpeta de falencias (PR #2): Minvu Conecta orienta el programa pero no el lugar;
el buscador de BancoEstado y Casaverso parten de proyectos y crédito; ninguno muestra el entorno
ni el costo de vivir ahí, y ninguno cita fuentes.

## Sponsors y herramientas (solo lo verificado en el código)

- **Croma:** paraderos, estaciones y recorridos de Red Movilidad, y búsqueda de lugares.
- **ElevenLabs:** agente de voz y chat con herramientas que llenan la ficha; los datos de postulación solo con consentimiento.
- **Velum Labs:** redacta el resumen «En simple»; se descarta si inventa cifras o usa «calificas», «hay cupo» o «te alcanza».
- Mapa abierto: MapLibre GL, OpenFreeMap y OpenStreetMap.
- **No decir** que usamos Firecrawl, Mistral ni Wispr Flow: no están en el producto.

## Rúbrica

| Criterio | Peso | Qué mostrar |
|---|---|---|
| Impacto | 35% | Las cifras grandes y la ficha para el Serviu |
| Creatividad | 25% | Un día en tu nueva vida; ver «Ideas del equipo» del diseño para potenciarlo |
| Funcionalidad | 25% | El flujo completo en la URL pública, en vivo |
| Complejidad técnica | 15% | Tres modos de ingreso a una sola ficha, cruces geográficos reales, cálculos en código |

## Preguntas difíciles del jurado

- **¿Esto no lo hace Minvu Conecta?** Orienta el programa, no el lugar; no incluye el DS19; en la
  RM solo 20 de 52 municipios lo tienen. Derivamos a él.
- **¿El Serviu los respalda?** No. Usamos datos públicos y le preparamos el caso a la familia.
- **¿Cómo saben que califico?** No lo decimos: cada requisito con su fuente, según lo ingresado.
- **¿Hay cupo?** No hay fuente abierta: «confirma con la inmobiliaria o el Serviu».
- **¿De dónde salen los casi 100 mil?** Dos cifras de la misma presentación del Minvu ante la
  Cámara (15-sep-2026): 44.243 de vivienda y 54.342 de mejoramiento.
- **¿Es un buscador de subsidios?** No, y la landing no lo promete. La app responde «dónde puedo vivir»:
  compara proyectos reales por cómo cambia tu día (horas, costo, salud y colegios) y deja la ficha lista
  para el Serviu. Los requisitos que muestra son los de un programa, el DS19, «según lo que declaras»;
  no elige el subsidio ni dice si calificas. Esto se dice aquí y en la pantalla «Tu subsidio», no en el
  titular de la portada.
- **¿Por qué el DS19? ¿Y el DS1 y el DS49?** Elegimos el DS19 porque es el programa con proyectos
  concretos y públicos (listado Minvu, 82 en la RM): ahí «dónde vivir» tiene respuesta en un mapa.
  El DS1 funciona distinto (la familia busca su propia vivienda), así que no hay una lista de lugares que
  comparar. El DS49 aparece como una segunda capa etiquetada: 108 proyectos de comités ya conformados,
  que no son oferta abierta y no entran en «mejor opción». Para ellos **no evaluamos requisitos**
  (los de DS19 no les aplican) y la pantalla debe decirlo. Decirlo: «cubrimos un programa y lo hacemos
  bien; la app dice qué no cubre y deriva al Serviu». Crecer es sumar otro listado oficial con su fuente;
  no cambia la lógica.
- **¿Y los datos personales?** Quedan en el navegador; el audio en modo voz pasa por ElevenLabs y
  lo avisamos.

## Qué no decir

- Que el Serviu nos apoya o nos pidió algo.
- «Calificas», «hay cupo» o «te alcanza» sin respaldo.
- «El Estado pierde plata»: decir «subsidios comprometidos que no llegan a ser casa».
- «No hay vivienda con subsidio en X comuna»: decir «ningún proyecto DS19 ni DS49 nuevo desde 2023».
- Cifras de atención municipal: no hay datos públicos.
