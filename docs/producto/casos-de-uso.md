# Casos de uso y alcance por público

Escrito el 5-dic a las 23:30 después de leer el repo completo (`main` en `bcfdede`: diseño aprobado, `lib/`, `worker/`,
`src/`, `tests/`, `docs/`). Es una **propuesta**: lo marcado «cambia el diseño» necesita acuerdo del equipo.

## Reglas asumidas (5-dic, 23:38)

1. **El emparejamiento de subsidios (F11) entra al alcance.** El diseño aprobado debe anotarlo en «Ideas del equipo». Los
   datos de DS1 y DS49 están en [../requisitos-subsidios](../requisitos-subsidios/README.md); falta pasarlos a código.
2. **Se permite «compartir mi resumen» con consentimiento expreso.** Es opcional, anónimo y sin RUT, nombres ni dirección.
   Hace falta guardar el resumen en un servidor, así que «base de datos: ninguna» deja de valer para esa función. Sigue
   valiendo para todo lo demás: la ficha completa se queda en el navegador.
3. **Pendiente de decisión:** radar territorial como pantalla o como lámina (ver la respuesta del 5-dic, 23:38).

Niveles que se usan en todo el documento:

| Nivel | Significa |
|---|---|
| **Hecho** | Ya está en `main` y tiene pruebas |
| **Domingo** | Entra en el MVP que se entrega el domingo 13:00 |
| **Visión** | Va como lámina o demo guiada en el pitch, sin construir |
| **Después** | Fuera del evento |

## 1. Qué es hoy el producto (estado verificado en el repo)

**Hecho (lógica y datos):** cálculo de costo y tiempo de traslado por integrante (`lib/calculos.ts`), ordenar los 82
proyectos DS19 según la familia (`lib/orden.ts`), comparación hoy contra proyecto (`lib/comparar.ts`), entorno de cada
proyecto (salud, colegios a 1 km, paradero, Metro, riesgo del plan regulador), requisitos DS19 con estado «cumple / no
cumple / falta dato / revisar» sin veredicto global (`lib/requisitos.ts`), ficha para el Serviu que viaja en un enlace y
un QR (`lib/ficha-serviu.ts`), herramientas de voz y chat con validación (`lib/ficha.ts`), resumen redactado con filtro
anti «calificas» (`lib/resumen.ts`) y rutas `/api` en el Worker.

**Hecho (pantallas):** inicio con la familia de ejemplo, formulario con mapa, mapa y lista de proyectos con filtro por
comuna, y el barrio de cada proyecto en 3D o 2D.

**Falta para el domingo:** la pantalla de comparación con la tabla y «un día en tu nueva vida» (hoy dice «en
construcción»), el orden de proyectos en pantalla, la pantalla de requisitos, la pantalla `/serviu` que lee el QR, la voz
y el chat (los botones están desactivados) y el despliegue en URL pública.

**No existe todavía:** ninguna vista para el Serviu más allá del QR, ni para el Minvu, la Cámara o las municipalidades.
No hay base de datos, y el diseño lo prohíbe para los datos de la familia.

## 2. Casos de uso de la familia

La familia es la usuaria principal: una persona que decide por su hogar en la Región Metropolitana, sin cuenta ni RUT.

| ID | Caso de uso | Qué ve | Nivel |
|---|---|---|---|
| F1 | Contar su situación (formulario, voz o chat) | Una ficha que se llena a la vista y se confirma antes de comparar | Formulario **hecho**; voz y chat **domingo** si la prueba de 1 hora resulta |
| F2 | Probar sin cargar datos | «Familia de ejemplo» ficticia de Cerro Navia que compara Andes Quilicura III y Los Suspiros 1 | **Hecho** |
| F3 | Explorar proyectos DS19 | Mapa y lista de 82 proyectos con comuna, año, estado de obra y viviendas; advertencia «confirma disponibilidad con la inmobiliaria o el Serviu» | **Hecho** |
| F4 | Ver qué proyectos le acomodan | Lista ordenada «según tiempo de viaje estimado» o «según gasto estimado en moverse», nunca «el mejor»; los sin dato aparte | Lógica **hecha**; pantalla **domingo** |
| F5 | Comparar su vida hoy con hasta 3 proyectos | Un día en tu nueva vida con horarios estimados, titular anual en horas y jornadas, tabla de costos, horas, paradero, Metro, consultorio, colegios y riesgo | **Domingo** (es la pantalla central) |
| F6 | Ver el barrio | Mapa 3D con pilar sobre el proyecto, cambio a 2D | **Hecho** |
| F7 | Entender el resultado | Resumen en lenguaje simple; el código calcula y el modelo solo redacta | **Domingo** |
| F8 | Saber qué requisitos cumple | Lista de requisitos DS19 con estado y enlace a la fuente, nunca «calificas» | Lógica **hecha**; pantalla **domingo** |
| F9 | Llevar el caso al Serviu | Ficha imprimible y QR con requisitos, proyectos de interés y si tiene subsidio sin aplicar; nunca ubicaciones, horarios ni gastos | Lógica **hecha**; pantalla **domingo** |
| F10 | Saber el siguiente paso | Inscribirse en Minvu Conecta (Res. Ex. 1.824), aviso de prioridad si tiene subsidio sin aplicar, ir al Serviu | **Domingo** (texto fijo con fuente) |
| F11 | **Ver qué subsidio le calza más (emparejamiento)** | Programas posibles (DS1 tramos 1 a 4, DS49, DS19) con requisitos por programa y aviso «sin llamado abierto ahora» | **Regla asumida.** Datos listos en [../requisitos-subsidios](../requisitos-subsidios/README.md) (PR #7). Domingo como lista de requisitos de 3 o 4 programas; ranking completo solo si sobra tiempo |
| F12 | Pedir aviso cuando se abra un llamado, y compartir su resumen anónimo | Casilla de consentimiento; aviso por correo o celular | **Después** del domingo. Exige servidor y revisar la Ley 21.719 |

Lo que la familia nunca ve ni entrega: RUT, ClaveÚnica, nombres, dirección escrita, un «calificas», un «hay cupo» ni un
«te alcanza». Todo tiempo y costo se rotula «estimado».

## 3. Serviu

**Hoy (domingo): un solo punto de contacto, la ficha que trae la familia.**

| ID | Caso de uso | Qué ve | Nivel |
|---|---|---|---|
| S1 | Atender a una familia que llega con su QR | Pantalla `/serviu`: estado de cada requisito con su fuente, proyectos de interés, y si tiene subsidio sin aplicar. Se decodifica en el navegador; no hay servidor | **Domingo** |
| S2 | Reconocer a quien tiene prioridad | Marca «subsidio sin aplicar», con el texto de la Res. Ex. 1.824 y la advertencia de que en DS19 rige directamente solo en proyectos sobre suelo Serviu, fiscal o público | **Domingo** |
| S3 | Enlace inválido o alterado | Mensaje «el enlace no es válido»; solo se aceptan datos con la forma esperada | Lógica **hecha** |

Lo que el Serviu **no** ve: dónde vive la familia, sus gastos, sus horarios ni su ubicación.

**Visión (lámina, sin construir):** casos ordenados por prioridad y avisos de llamados vigentes. Para ver varios casos
juntos haría falta que la familia acepte compartir su resumen, y eso requiere guardar datos en un servidor. **Hoy el diseño
no lo permite.** Se presenta como el paso siguiente, con consentimiento expreso.

Mensaje que se mantiene: **no decir que el Serviu nos respalda ni nos pidió algo.** Un organizador comentó que el Serviu
pidió un track propio; es su opinión, no un respaldo.

## 4. Minvu, Cámara Chilena de la Construcción y municipalidades

El diseño dice que un panel para el Serviu o la CChC es solo visión en el pitch. Lo mismo vale para el Minvu y los
municipios. Pero hay una versión que **no usa datos de familias** y se puede mostrar con lo que ya está en el repo.

**Idea: un «radar territorial» de solo lectura**, construido con datos públicos (capa DS19 del Minvu, campamentos, déficit
del Censo 2024, subsidios otorgados y pagados). No necesita base de datos ni guardar nada de ninguna familia.

| Público | Caso de uso | Qué vería | Con qué dato | Nivel |
|---|---|---|---|---|
| **Minvu** | M1: ver dónde hay oferta DS19 y dónde falta | Mapa y tabla por comuna: proyectos y viviendas DS19 declarados desde 2023, déficit y campamentos | `docs/datos/comunas-rm.csv`, 82 proyectos | **Visión** (lámina o demo guiada) |
| Minvu | M2: ver cómo se complementa con Minvu Conecta | Derivación final de la familia a Minvu Conecta; no replica su inscripción | `lib/requisitos.ts` (`AVISO_PRIORIDAD`) | **Domingo** (ya forma parte de F10) |
| **Cámara (CChC)** | C1: zonas con demanda posible y sin oferta de obras con subsidio | La misma tabla por comuna con el hueco: por ejemplo, 27 de 52 comunas de la RM sin proyecto DS19 declarado desde 2023 | `docs/datos/07-comunas-rm.md` | **Visión** |
| CChC | C2: demanda real por zona | Cuántas familias miran cada comuna | Exige guardar datos de familias | **Después**, con consentimiento |
| **Municipalidad** | N1: primera línea de atención de vivienda | El mismo flujo de la familia, abierto en el mesón de la oficina: sin convenio, sin cuenta | App tal como está | **Visión**, usa el producto actual |
| Municipalidad | N2: ficha de su comuna | Proyectos DS19 en su comuna, campamentos y déficit; qué programas hay | `docs/datos` por comuna | **Visión** |
| Municipalidad | N3: cuántas consultas se resuelven sin el funcionario | Contador anónimo de fichas completadas | Exige medir uso | **Después** |

Cuidado con la cifra de atención municipal: no hay datos públicos. Para el Serviu RM sí: 89.520 atenciones ciudadanas en
2025 (Cuenta Pública 2026).

## 5. Qué entra el domingo y qué se queda como visión

1. **Entra:** F1 (formulario), F2, F3, F4, F5, F6, F7, F8, F9, F10, S1, S2. Es el flujo de principio a fin que la
   rúbrica pide (25% de funcionalidad).
2. **Entra solo si sobra tiempo:** F1 por voz y chat, F11 con la lista de requisitos de 3 o 4 programas.
3. **Va en láminas y demo guiada:** M1, C1, N1, N2, y la idea de «casos ordenados» para el Serviu.
4. **Se queda para después:** F12, C2, N3 y todo lo que exija guardar datos de familias.

## 6. Contradicciones y huecos que encontré

- **Emparejamiento (F11) contra el diseño:** el diseño aprobado compara proyectos DS19 y deja DS49 «si sobra tiempo».
  El emparejamiento entre programas es un cambio de alcance. Propuesta: que el equipo lo apruebe y se anote en «Ideas del
  equipo» del diseño antes de construir algo.
- **Datos de familias para el Serviu, la CChC y los municipios:** lo que más valor da a esos públicos (demanda agregada,
  casos ordenados) requiere guardar datos, y el diseño dice «base de datos: ninguna» y «datos en el navegador». O se
  mantiene la privacidad y esos públicos reciben solo datos públicos, o se agrega un «compartir mi resumen anónimo» con
  consentimiento. Es una decisión de producto y de ley (Ley 21.719, en vigor a más tardar el 15-oct-2027 según una sola
  fuente que falta confirmar).
- **Requisitos solo de DS19:** `lib/requisitos.ts` no conoce DS1 ni DS49, pero esos datos ya existen en el PR #7. Si se
  aprueba F11, hay que pasarlos a código con pruebas.
- **El Serviu aparece en el diseño solo «al final»**, y el pitch lo trata como cliente principal. Conviene decidir un
  mensaje: «la familia llega al Serviu con el trabajo hecho», que no promete nada del Serviu.
- **Simulación de traslado:** hoy es línea recta por un factor de calle de 1,3 y una velocidad fija. Los parámetros por edad,
  por vehículo y por franja de [../traslados](../traslados/README.md) (PR #5) aún no están en el código; mejorarían
  la credibilidad sin cambiar el alcance.
- **Los proyectos DS19 no traen precio ni tramo ni cupos** (la capa no los tiene). Por eso no se puede decir qué
  subsidio alcanza en cada proyecto, y la pantalla debe seguir diciendo «confirma disponibilidad».

## 7. Decisiones que necesito del equipo

1. ¿Se aprueba el emparejamiento (F11) como parte del domingo o como visión?
2. ¿Se permite «compartir mi resumen» con consentimiento para alimentar a Serviu, CChC y municipios, o se mantiene todo
   en el navegador y esos públicos ven solo datos públicos?
3. ¿Se muestra el radar territorial (M1, C1, N2) como una pantalla pública de solo lectura o solo como lámina?
