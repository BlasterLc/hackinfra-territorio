# Qué comprueba el Serviu y qué debería traer la ficha

Para que quien atiende en el Serviu parta con el caso ordenado, la ficha debe traer lo que la oficina va a verificar. Esta tabla cruza esos puntos con lo que **hoy** pregunta la app (RSH, ahorro y subsidio sin aplicar) y propone el campo que falta. Todo lo que la familia ingresa es **declarado, no verificado**.

Fuente de las reglas: [operacion-2026.md](../requisitos-ds19/operacion-2026.md) (tabla de requisitos y documentos, leída el 5-dic-2026) y [norma.md](../requisitos-ds19/norma.md). Los requisitos de DS1 y DS49 están en la rama `datos/requisitos-ds1-ds49` (PR #7).

**Tres reglas de diseño**

1. **La ficha no calcula puntaje ni dice «calificas».** Cada punto sale como «según lo declarado: se cumple, no se cumple, falta dato o revisar con el Serviu».
2. **El enlace y el QR llevan solo el estado de cada requisito**, nunca valores. El tramo exacto, el ahorro y el ingreso se ven en la hoja impresa, que queda en manos de la familia. El enlace usa el fragmento `#d=...`, que el navegador no envía al servidor.
3. **No se piden nombre, RUT, dirección escrita ni datos de menores** (solo cuántas personas hay en el núcleo). Es el límite del diseño aprobado.

«Sensible» significa datos de situación socioeconómica o de salud, que la Ley 21.719 trata como sensibles. Ver [consentimiento-informado.md](consentimiento-informado.md).

## A. Lo que el Serviu comprueba para ver si el caso avanza (prioridad domingo)

| # | Qué comprueba, y regla | Con qué lo comprueba | Hoy en la ficha | Campo propuesto (declarado) | Sensible | Fuente |
|---|---|---|---|---|---|---|
| A1 | **Tipo de subsidio previo.** En la ruta de vulnerables es obligatorio un DS49 individual o un DS1 tramo 1 sin aplicar. Sin subsidio, no se cumple esa ruta. | Comprobante del subsidio vigente | Parcial: solo «¿tiene subsidio sin aplicar?» | Tipo: ninguno, DS49 individual, DS49 colectivo, DS1 T1, T2, T3, otro | No | Res. Ex. 1635/2026, resuelvo 1 [F2] |
| A2 | **Vigencia del subsidio.** DS1 T1: hasta 60 meses desde el inicio. DS49: vigente, o «vigente no pagado» (exige prórroga). | Comprobante del subsidio | No | Año y mes en que se aprobó el subsidio; estado: vigente, vigente no pagado, vencido, no sé | No | Res. 1635, resuelvo 1 [F2] |
| A3 | **Región del subsidio.** Debe ser la RM, o indicar la RM como preferencia, o cambiarse antes del cierre. | Comprobante del subsidio | No | Región en que se otorgó | No | Res. 1635, resuelvo 1 [F2] |
| A4 | **Tramo del RSH.** Hasta 90% para sectores medios; con más de 90% solo viviendas de sectores medios y con tope de ingreso. | RSH vigente | Sí | Tramo (%) | Sí (socioeconómico) | [F1], Res. 700 resuelvo 17 [F9] |
| A5 | **Núcleo familiar en el RSH actual.** Mínimo 2 personas, salvo 60 años o más o inscripción en el Registro Nacional de la Discapacidad. Los integrantes declarados deben estar en el RSH actual. | RSH y declaración de núcleo | No | Cuántas personas tiene el núcleo; si el RSH está actualizado con todas; si postula sola o solo con 60+ o discapacidad | Sí (si se declara discapacidad: salud) | DS19 arts. 16 y 19; Res. 1635, resuelvo 5 |
| A6 | **Ahorro actual y ahorro acreditado.** El ahorro actual debe ser igual o mayor al acreditado cuando obtuvo el subsidio; si es menor, el Serviu libera el cupo. Sectores medios: 50 UF, o 100 UF si el precio supera el umbral. | Cartola de la cuenta de ahorro para la vivienda | Parcial: solo el ahorro actual | Ahorro actual (UF) y ahorro acreditado al obtener el subsidio (UF) | Sí (socioeconómico) | Res. 1635, resuelvo 4 [F2]; DS19 art. 3 |
| A7 | **No propiedad.** Nadie del núcleo, incluidos cónyuge o conviviente civil, es dueño de una vivienda. | Declaración de núcleo y de no propiedad habitacional | No | «¿Alguien del núcleo es dueño de una vivienda?»: sí, no, no sé | No | [F1]; Res. 1635, resuelvo 5 |
| A8 | **Subsidio aplicado antes.** En sectores medios, no haber aplicado antes un subsidio habitacional. | Declaración jurada de postulación | No | «¿Han usado antes un subsidio para comprar o construir?»: sí, no, no sé | No | Folleto DS19 [F11] |
| A9 | **Identidad.** Cédula vigente; extranjeros, con residencia definitiva. ClaveÚnica en la ruta de vulnerables (sin ella, apoyo presencial). | Cédula; ClaveÚnica | No | «¿Tiene cédula vigente?» «¿Tiene ClaveÚnica?»; «¿Cédula de extranjero con residencia definitiva?» (solo si aplica) | No | [F2] resuelvos 1 y 3; [F11]; [F12] |

## B. Lo que ayuda y se puede pedir si la familia quiere (prioridad después del domingo)

| # | Qué comprueba, y regla | Con qué lo comprueba | Hoy en la ficha | Campo propuesto (declarado) | Sensible | Fuente |
|---|---|---|---|---|---|---|
| B1 | **Edad.** 18 años o más (sectores medios). | Cédula | No | «¿Quien postula tiene 18 años o más?»: sí o no | No | [F11]; [F12] |
| B2 | **Ingreso del núcleo**, solo si el RSH es mayor a 90%. Se compara con el tope del llamado y el número de integrantes. | Declaración de ingresos | No | Ingreso líquido mensual del núcleo; solo se pregunta si el tramo es mayor a 90% | Sí (socioeconómico) | Res. 700 resuelvo 17 [F9] |
| B3 | **Antigüedad de la cuenta de ahorro.** 12 meses como mínimo en DS1. | Cartola | No | Meses de antigüedad de la cuenta | No | Fichas DS1 (ver PR #7) |
| B4 | **Minvu Conecta.** Exigido en proyectos sobre suelo público y por el art. 3.4 de la Res. 1.824; los llamados DS19 de la RM 2026 no lo mencionan. | Inscripción en la plataforma | No | «¿Está inscrita en Minvu Conecta?»: sí, no, no sé | No | Res. 1.824 [F7]; [F2] |
| B5 | **Un llamado a la vez.** Solo un llamado y un grupo de inscripción. | Registro del llamado | No | «¿Está inscrita hoy en otro llamado DS19 abierto?» | No | Res. 1635, resuelvo 3 [F2] |
| B6 | **Plan de Integración Social.** Participar es obligatorio. | Declaración jurada | No | Texto informativo; sin campo | No | Res. 1635, resuelvo 7; art. 3 c DS19 |
| B7 | **Discapacidad con movilidad reducida**, inscrita en el Registro Nacional de la Discapacidad. Da opción a viviendas adaptadas. | Credencial o certificado de discapacidad | No | «¿Alguien del núcleo tiene movilidad reducida inscrita en el Registro?»: sí, no, prefiero decirlo en la oficina | **Sí (salud)** | Res. 1635 [F2] |
| B8 | **Crédito hipotecario.** No hay requisito publicado de preaprobación para DS19; se necesita solo si ahorro, subsidio y bonos no cubren el precio. El DS1 2026 la eximió en adquisición. | Preaprobación del banco, si corresponde | No | Informativo; sin campo | No | [F11]; [F1]; [F12] |

## C. Lo que la ficha no debe pedir

| Dato | Por qué no |
|---|---|
| **Puntaje de la nómina** (antigüedad del subsidio, postulaciones no seleccionadas, inscripciones previas, residencia en la comuna, jefa de hogar, persona mayor) | El Serviu lo calcula con sus sistemas y las reglas cambian por llamado (la residencia pesó 40% en el 1.° llamado de 2026 y 15% en el 2.°). Mostrarlo parecería un pronóstico de selección: en el 1.° llamado fueron 476 seleccionados de 2.766 inscritos. |
| **Estado civil, hijos a cargo y otros datos de la jefa de hogar** | Es dato de la familia que el Serviu ya tiene en el RSH; sumaría datos sensibles sin ayudar a la atención. |
| **Cupo de casos críticos** (asignación directa, Catastro de Campamentos, informe social) | Reserva de hasta 15% que gestiona el Serviu en persona. La ficha puede decir en texto: «si crees estar en este caso, consúltalo en la oficina». |
| **Nombre, RUT, dirección escrita, nombres o edades de menores** | Quien atiende debe identificar a la persona en la oficina. Pedirlos en la app agregaría riesgo sin mejorar la atención. |

## Qué cambia en el código

- Los campos de A1 a A9 y B1 a B7 **no existen** en `Ficha.postulacion` (`lib/tipos.ts`). Agregarlos cambia el contrato común: hay que avisar a los tres computadores.
- `lib/requisitos.ts` hoy evalúa seis reglas del DS19. Los campos nuevos habilitan las demás, con la misma regla de estados.
- El QR ya envía solo el estado de cada requisito (`lib/ficha-serviu.ts`). Los requisitos nuevos solo suman ids; no cambia lo que viaja.
- La hoja impresa puede mostrar los valores que la familia ingresó, porque queda con ella.

## Fuentes

- [F1] [Información para familias con o sin subsidio, DS19 (Minvu)](https://www.minvu.gob.cl/beneficio/vivienda/informacion-para-familias-con-o-sin-subsidio-interesadas-en-incorporarse-a-proyectos-ds-19/)
- [F2] [Res. Ex. 1635/2026, 2.° llamado de familias vulnerables (Serviu RM)](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/11/DS.19_RES.-EX.-1635-2026_2°LLAMADO-DE-FAMILIAS-VULN.-2026.pdf)
- [F7] [Res. Ex. 1.824 (Diario Oficial, 10-12-2025)](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf)
- [F9] [Res. Ex. 700, 12-05-2026 (Minvu)](https://www.minvu.gob.cl/wp-content/uploads/2026/06/Resolucion-700-EXENTA_12-MAY-2026.pdf)
- [F11] [Folleto DS19 (Minvu)](https://www.minvu.gob.cl/wp-content/uploads/2026/03/DS19_folleto.pdf)
- [F12] [Primer llamado nacional 2026, DS1 (Minvu)](https://www.minvu.gob.cl/postulacion/primer-llamado-nacional-2026-para-postular-al-subsidio-para-sectores-medios-d-s-1/)

## Límites

- Estas reglas son de los llamados de 2026 en la RM. Cambian por llamado; cada requisito debe mostrar la fecha de su fuente.
- Falta el umbral de RSH de la «familia vulnerable» del art. 2 c del DS19: no aparece en las fuentes operativas.
- Esto no es asesoría legal ni una respuesta del Serviu. El Serviu no nos pidió esta ficha ni la respalda.
