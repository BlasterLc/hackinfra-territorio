# Carga del Serviu, Contraloría, ley de datos personales y Minvu Conecta (vía Croma)

> Notas del 5-dic-2026, **sin revisión humana**. Resumen en el [README](README.md).

# Carga de atención de la institucionalidad de vivienda (RM) y marco legal para una app de orientación habitacional — al 5 dic 2026

Herramientas usadas: Croma (leychile_norm, leychile_norms_search, leychile_articles_search, contraloria_cl_dictamenes_search, contraloria_cl_dictamen, extract_markdown) y WebSearch. Sin acceso a Internet desde el shell. Cada cifra indica su año.

## 1. Carga de atención en Serviu Metropolitano, Minvu y oficinas municipales

### Takeaway
La única cifra oficial de atención encontrada es la de Serviu RM: 89.520 atenciones ciudadanas en 2025, en las oficinas provinciales. No hay cifras públicas halladas de tiempos de respuesta, reclamos ni consultas por tema, ni de oficinas municipales de vivienda. El propio Serviu RM declara que el aumento de la demanda obligó a reforzar el SIAC y a pasar de un modelo informativo a uno resolutivo.

### Cited Findings
- Serviu RM registró 89.520 atenciones ciudadanas durante 2025 (provincias de Santiago, Cordillera, Maipo, Talagante, Melipilla y Chacabuco). Es la cifra de la Cuenta Pública conjunta Seremi-Serviu RM presentada el 29 de julio de 2026. La lámina las describe como la "puerta de entrada" a los programas; no desglosa por tema ni por tiempo de espera — [Cuenta Pública 2026 Seremi-Serviu RM (PPT)](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/07/PPT-CUENTA-PUBLICA-2026-.pptx.pdf)
- La misma presentación dice: "El aumento de la demanda habitacional hizo necesario fortalecer la atención ciudadana". El foco fue "pasar de un modelo informativo a uno con mayor capacidad de respuesta y resolución". Incluyó oficinas provinciales reforzadas, la nueva oficina de Chacabuco y equipos multidisciplinarios (social, jurídico, técnico) — [Cuenta Pública 2026 (PPT)](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/07/PPT-CUENTA-PUBLICA-2026-.pptx.pdf)
- Red de atención presencial de Serviu RM (informe 2024-2025): 5 OIRS permanentes (Santiago, Puente Alto, San Bernardo, Melipilla, Talagante). En junio de 2025 se inauguró la OIRS de Chacabuco (Colina), para reducir tiempos de traslado a Santiago — [Informe Cuenta Pública 2024-2025 Seremi-Serviu RM](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2025/07/Informe-Cuenta-Publica-2024_2025.pdf)
- Escala de la demanda en la RM: entre julio 2025 y mayo 2026 se asignaron 29.983 subsidios (13.857.127 UF). De ellos, 6.665 fueron DS19 (4.058.985 UF) — [Cuenta Pública 2026 (PPT)](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/07/PPT-CUENTA-PUBLICA-2026-.pptx.pdf)
- Dotación efectiva de Serviu RM en 2025: 868 personas (670 profesionales/técnicos y 103 administrativos aprox.; ver tabla del BGI). El presupuesto 2025 de Serviu RM fue 22,3% del total Minvu. El BGI no publica en su texto métricas de atención, tiempos de respuesta ni reclamos — [Balance de Gestión Integral 2025 Serviu RM (Dipres)](https://www.dipres.gob.cl/597/articles-419621_doc_pdf.pdf)
- La consulta ciudadana sobre el Plan de Emergencia Habitacional en la RM (2.º semestre 2024) identificó como principal problema percibido la "permisología", no la falta de orientación — [Informe Cuenta Pública 2024-2025](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2025/07/Informe-Cuenta-Publica-2024_2025.pdf)
- Minvu declara que Nuevo Minvu Conecta busca "reducir visitas presenciales", con un asistente virtual 24/7 y derivación a funcionario (cuadernillo, enero 2026). Es un objetivo declarado, no un resultado medido — [Cuadernillo Nuevo Minvu Conecta (Minvu, ene 2026)](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- El rol municipal descrito ante Contraloría (La Pintana, 2026): el Departamento de Vivienda municipal "cumple funciones de orientación y apoyo en la búsqueda de soluciones habitacionales". El Serviu recibe, valida y prioriza los antecedentes — [Contraloría OF143079/2026](https://www.contraloria.cl/pdfbuscador/dictamenes/OF143079N26/html)
- Minvu reporta un comité inter-PMG de Calidad de Servicio y Experiencia Usuaria (Plan de Mejoramiento 2025, plan trienal 2026-2028), sin cifras en la nota — [Minvu, 29/12/2025](https://www.minvu.gob.cl/noticia/minvu-avanza-en-fortalecer-proceso-de-modernizacion-transformacion-e-innovacion-y-entregar-una-atencion-de-calidad/)

### Inferences
- 89.520 atenciones en 2025 sirve como orden de magnitud del flujo en oficinas provinciales Serviu RM. No permite afirmar qué fracción son consultas de orientación DS19 que una app podría evitar; el pitch no debería cuantificar un porcentaje de descongestión sin dato propio.
- El Serviu ya se mueve hacia atención resolutiva y Minvu hacia canales digitales (Conecta). La app debería presentarse como complemento de preparación de la visita y no como sustituto de esos canales.

### Gaps
- Tiempos de respuesta, reclamos SIAC/OIRS, solicitudes de transparencia y consultas por tema de Serviu RM y Minvu: no encontrados. Se probó: BGI 2025 Serviu RM, Informe Cuenta Pública 2024-2025, PPT Cuenta Pública 2026, nota Minvu 29/12/2025 y búsquedas web. Quedaron sin leer: Memoria CPLT 2025, Fiscalización DAI 2025 del Consejo para la Transparencia, la cuenta pública nacional Minvu 2026 (PDF Ministerio_de_ViviendaVF-0226) y el PDF de cuenta pública Minvu 2025 (sin contenido legible).
- Cifras de oficinas municipales de vivienda o EGIS municipales en la RM: no encontradas. Solo hay evidencia cualitativa (La Pintana) y el dato de acceso municipal a Minvu Conecta.
- No se verificó si las 89.520 atenciones son solo SIAC provincial o incluyen la sede central de Santiago; la lámina las atribuye a las oficinas provinciales.

## 2. Contraloría General de la República y normas Ley Chile (DS19, Minvu Conecta, Res. Ex. 1.824)

### Takeaway
Contraloría tiene dictámenes 2024-2026 que afectan directamente la "ficha": causales de no pago del subsidio (compra de otro inmueble, matrimonio con propietario con subsidio), un decreto modificatorio de DS1/49/10/19 que representó en 2025 (exigencias a extranjeros), y el rol municipal en DS19. No se encontró dictamen específico sobre la Res. Ex. 1.824; la resolución misma sí fue leída íntegra en el Diario Oficial.

### Cited Findings
- Dictamen E171700/2025 (10-10-2025): ratifica y complementa el oficio E481831/2024 de Contraloría Regional del Biobío. Concluye que no procede pagar el subsidio habitacional en un caso de adquisición de inmueble entre la fecha de postulación y la de escritura de compraventa. Fuentes: DTO 19/2016 arts. 1 y 29 inc. 4. Solo se leyeron asunto y descriptores (no el texto completo) — [CGR E171700/2025](https://www.contraloria.cl/pdfbuscador/dictamenes/E171700N25/html)
- Dictamen E626/2025 (03-01-2025): los subsidios de los DS1/2011 y DS19/2016 no pueden pagarse si, tras la selección y hasta la escritura, el asignatario se casó con una persona propietaria de una vivienda adquirida también con subsidio habitacional — [CGR E626/2025](https://www.contraloria.cl/pdfbuscador/dictamenes/00E626N25/html)
- Dictamen E123179/2025 (22-07-2025): Contraloría no dio curso al decreto Minvu N.º 18/2024, que modificaba DS1, DS49, DS10 y DS19, por no ajustarse a derecho. Motivos: contraviene el art. 18 de la Ley 21.325 (migración). No procede exigir a extranjeros documentos apostillados/legalizados para acreditar un hecho negativo cuando a chilenos basta declaración jurada. Y al subir de 5 a 10 años el plazo de no enajenación del DS1 se omitió adecuar los arts. 33 c), 34 b) y 41 inc. 2 — [CGR E123179/2025](https://www.contraloria.cl/pdfbuscador/dictamenes/E123179N25/html)
- Dictamen E507615/2024 (02-07-2024): "cursa con alcance" el decreto N.º 15/2024 Minvu (modificación del reglamento del sistema integrado de subsidio habitacional; descriptor: programa de integración social y territorial). Solo asunto y descriptores — [CGR E507615/2024](https://www.contraloria.cl/pdfbuscador/dictamenes/E507615N24/html)
- Dictamen E414591/2023: las municipalidades pueden actuar como entidades desarrolladoras en el DS19 — [CGR E414591/2023](https://www.contraloria.cl/pdfbuscador/dictamenes/E414591N23/html)
- Dictamen OF143079/2026 (29-07-2026), sobre La Pintana y el proyecto La Platina (DS49): señala que el proceso de demanda usó información de la plataforma MINVU Conecta. El SERVIU RM recibe y valida antecedentes y fija la prelación (res. exenta 1.909/2021). El municipio solo orienta y difunde, y no se advirtieron irregularidades — [CGR OF143079/2026](https://www.contraloria.cl/pdfbuscador/dictamenes/OF143079N26/html)
- Búsqueda "Minvu Conecta" en dictámenes (todas las fechas): solo OF143079/2026 es pertinente. El resto de los 7 resultados no trata de la plataforma — [Croma/CGR](https://www.contraloria.cl/pdfbuscador/dictamenes/OF143079N26/html)
- Res. Ex. 1.824 Minvu (2-12-2025; publicada en el DO el 10-12-2025; vigente desde el 18-12-2025):
  - Inscripción obligatoria en "Nuevo Minvu Conecta" como requisito para acceder a cualquier programa habitacional Minvu (art. 3), incluidos los gestionados por EP, cooperativas y gestores privados.
  - Aplica a proyectos Serviu en terrenos públicos, incluido DS19 en terrenos Serviu/fiscales (art. 1 n.º 3 c).
  - Para DS19, la vinculación de familias vulnerables sigue la res. exenta 513/2023 (sistema electrónico de inscripción y selección), con inscripción en Minvu Conecta (art. 8).
  - Proporciones de vinculación (art. 4): familias organizadas hasta 70%, individuales no menos de 15%, casos sociales hasta 5%, campamentos no menos de 15%.
  - Criterios de puntaje mínimos (art. 5): antigüedad en Conecta, comuna de residencia según RSH, vulnerabilidad, composición familiar, etc.
  - Los Serviu pueden firmar convenios de gestión de demanda y prelación con municipios (art. 6).
  - Documentos al ser seleccionados: cédulas del núcleo, certificado de residencia basado en el domicilio en Conecta, aceptación y poder simple (art. 10 n.º 9).
  — [Res. Ex. 1.824, Diario Oficial 44.320](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf)
- Ley 21.450 (arts. 15, 16 y 19 de la Ley de Gestión de Suelo) es el fundamento de la Res. 1.824 — [Res. Ex. 1.824](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf)

### Inferences
- La "ficha" de la app debería advertir sobre las causales de no pago (E171700/2025, E626/2025): no comprar otro inmueble entre postulación y escritura, y el efecto del matrimonio con propietario con subsidio.
- Para DS19 en terrenos públicos, la asignación de cupos vulnerables pasa por inscripción en Minvu Conecta y un sistema electrónico, no por llegar al Serviu con una ficha. El valor de la app es preparar la inscripción y la documentación. No hay base para sugerir que reemplaza ese proceso.
- El dictamen E123179/2025 sugiere cautela con requisitos para extranjeros: hay un decreto modificatorio que Contraloría no cursó. Conviene verificar el texto reglamentario vigente antes de listar requisitos.

### Gaps
- No se buscó un dictamen específico sobre la Res. 1.824 más allá de la búsqueda "Minvu Conecta"; no se encontró ninguno. No se reviso la versión Ley Chile (leychile) de la Res. 1.824 ni del DS19 (decreto 19/2016): solo el DO de la resolución y menciones en dictámenes.
- Dictámenes E171700/2025 y E507615/2024: solo asunto y descriptores leídos. Texto completo pendiente.
- No se verificó si el decreto 18/2024 fue reingresado y tomado razón después de la representación.

## 3. Ley 21.719 (protección de datos personales): vigencia y obligaciones para la app

### Takeaway
La Ley 21.719 NO entra en vigor el 1-dic-2026: la Ley 21.855 (DO 23-11-2026) la postergó al 15 de octubre de 2027. A la fecha de corte (5-dic-2026) rige aún la Ley 19.628 anterior. Cuando entre en vigor, una app con voz enviada a un tercero fuera de Chile enfrenta consentimiento, categoría sensible/biométrica, deber de información, encargado y reglas de transferencia internacional.

### Cited Findings
- Vigencia original: art. primero transitorio de la Ley 21.719 (publicada 13-12-2024), el día primero del mes vigésimo cuarto posterior a la publicación, es decir, 1-dic-2026 — [Ley 21.719, DO 44.023](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Ley 21.855 (promulgada 19-11-2026, publicada 23-11-2026): reemplaza esa frase por "15 de octubre de 2027". Además amplía el Consejo Directivo de la Agencia a cinco consejeros; la primera designación debe ser a más tardar 9 meses antes de la vigencia, y la propuesta al Senado dentro de 10 días desde la publicación — [Ley 21.855, DO 44.606](https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf)
- Análisis de Garrigues (23-11-2026): la Ley 21.855 no modifica aspectos sustantivos (principios, derechos, obligaciones, infracciones). La amonestación en lugar de multa durante el primer año solo aplica a empresas de menor tamaño (Ley 20.416); las demás quedan sujetas a multas desde el 15-10-2027 — [Garrigues](https://www.garrigues.com/es_ES/noticia/chile-aplaza-octubre-2027-entrada-vigencia-nueva-ley-proteccion-datos-personales-modifica)
- Nota de actualización: la ficha de Ley Chile consultada vía Croma (as_of 04-11-2026) aún mostraba la vigencia diferida al 2026-12-01; está desfasada respecto de la Ley 21.855 — [Ley Chile Ley 21.719](https://www.bcn.cl/leychile/navegar?idNorma=1209272)
- Consentimiento (art. 12): debe ser libre, informado y específico en su finalidad, previo e inequívoco, mediante declaración verbal, escrita, medio electrónico equivalente o acto afirmativo — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Otras fuentes de licitud sin consentimiento (art. 13): obligación legal, contrato o medidas precontractuales, interés legítimo, entre otras — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Datos sensibles (definición del art. 2 g): incluye situación socioeconómica, datos de salud, perfil biológico, datos biométricos, origen étnico, entre otros. Su tratamiento exige consentimiento expreso, con excepciones taxativas (art. 16) — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Biométricos (art. 16 ter): datos de características físicas, fisiológicas o conductuales que "permitan o confirmen la identificación única" de una persona, "tales como la huella digital, el iris, los rasgos de la mano o faciales y la voz". Exige además informar sistema usado, finalidad, período y forma de ejercer derechos — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Anonimización (art. 2 k): procedimiento irreversible; un dato anonimizado deja de ser dato personal. Seudonimización es otra categoría y sigue siendo dato personal — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Deber de información y transparencia (art. 14 ter): política de tratamiento, identificación del responsable, categorías de datos, finalidades, destinatarios, seguridad, derechos, plazo de conservación, y la transferencia a un tercer país con o sin nivel adecuado de protección — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Protección desde el diseño y por defecto (art. 14 quáter): tratar solo datos estrictamente necesarios; seguridad (art. 14 quinquies), con cifrado y seudonimización como ejemplos. El responsable debe acreditar las medidas en caso de incidente — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Encargado (art. 15 bis): trata según instrucciones del responsable. Debe haber contrato con objeto, duración, finalidad y tipo de datos. Si lo usa para otro fin se le considera responsable — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Evaluación de impacto (art. 15 ter): obligatoria, entre otros casos, en tratamiento masivo o a gran escala y en tratamiento de datos sensibles en las hipótesis de excepción del consentimiento — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Transferencia internacional (arts. 27-28): es lícita si el destino tiene nivel adecuado según la Agencia, o si hay cláusulas contractuales u otros instrumentos con garantías adecuadas, o modelo de cumplimiento/certificación. Sin ello, solo transferencias específicas y no habituales, por ejemplo con consentimiento expreso para una transferencia específica y determinada, o si es necesaria para ejecutar un contrato con el titular. La Agencia publicará la lista de países adecuados y cláusulas modelo — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Ámbito territorial (art. 1 bis): aplica si el responsable está establecido en Chile, o si, estando fuera, ofrece bienes o servicios a titulares en Chile — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Niños, niñas y adolescentes (art. 16 quáter, según resumen BCN): menores de 16 requieren consentimiento de representantes legales — [Ley Chile Ley 21.719](https://www.bcn.cl/leychile/navegar?idNorma=1209272)
- Sanciones (art. 35): leves hasta 5.000 UTM, graves hasta 10.000 UTM y gravísimas hasta 20.000 UTM; para empresas no pequeñas reincidentes, hasta 2% o 4% de ingresos anuales — [Ley 21.719, DO](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf)
- Para organismos públicos (art. 54-55 y transitorio quinto), el delegado debe ser funcionario de dotación. El reglamento de modelos de prevención (Decreto Hacienda 662, DO 9-09-2026) regula certificación voluntaria — [Decreto 662, DO 44.546](https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/09/44546/01/2865940.pdf)
- Minvu lista entre sus próximos pasos de Conecta: "asegurar el cumplimiento de la ley de protección de datos personales" — [Cuadernillo Nuevo Minvu Conecta](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)

### Inferences
- Antes del 15-10-2027 no rigen las nuevas obligaciones, pero diseñar hoy bajo ellas evita rediseño. Es una inferencia de diseño, no una obligación vigente.
- Si los datos familiares nunca salen del navegador y no llegan al equipo, es defendible que el equipo no los trata. Sin embargo, la definición de tratamiento incluye "almacenar", y el titular y su dispositivo quedan fuera solo bajo la excepción de actividades personales (art. 1). Esto requiere validación jurídica.
- Los datos "anónimos" enviados a servicios solo salen del régimen si la anonimización es irreversible según el art. 2 k; datos seudonimizados o con identificadores técnicos persistentes siguen siendo personales.
- El audio de voz hacia un proveedor tercero conlleva tres puntos: (1) el proveedor sería encargado (art. 15 bis) con contrato; (2) si el proveedor está fuera de Chile hay transferencia internacional (arts. 27-28), y mientras la Agencia no publique países adecuados el camino práctico son cláusulas con garantías o consentimiento expreso específico; (3) la voz es biométrica solo cuando permite o confirma identificación única, por lo que el uso solo para transcribir probablemente no encaja, pero el audio puede revelar datos sensibles declarados (salud, situación socioeconómica) y exigir consentimiento expreso. Estas lecturas son interpretación, no criterio de la Agencia (aún no constituida).
- El audio con declaraciones sobre ingresos, discapacidad o salud calza en la definición de sensibles, así que conviene consentimiento expreso y retención mínima (principio de proporcionalidad).

### Gaps
- No se encontró texto sobre derechos ARCO ni sobre la Ley 19.628 anterior (la búsqueda en norm_id 141599 devolvió 0 resultados; probablemente id incorrecto). No se leyeron arts. 3 (principios), 14 sexies (reporte de vulneraciones) ni 16 quáter completo.
- No hay lista de países adecuados ni cláusulas modelo, porque la Agencia aún no existe (Consejo por designar entre dic 2026 y ene 2027 según Garrigues, que cita la ley).
- No se verificó el estado de nombramiento del Consejo al 5-dic-2026.
- Sin criterio de Contraloría ni de la Agencia sobre apps solo-navegador o voz.

## 4. Minvu Conecta: estadísticas oficiales de uso

### Takeaway
La fuente oficial más reciente hallada es el cuadernillo de Minvu (enero 2026, taller del 23-dic-2025). Confirma ~2,5 millones de registros y 20 de 52 municipios RM con acceso, sin estadísticas de 2026 sobre derivaciones ni usos. Desde el 18-dic-2025 la inscripción es obligatoria para cualquier programa habitacional.

### Cited Findings
- Minvu Conecta Gestión de la Demanda consolida "aproximadamente 2,5 millones de registros de usuarios/beneficiarios" (dic 2025) — [Cuadernillo Nuevo Minvu Conecta](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- Acceso institucional (dic 2025): 216 municipalidades con acceso vigente, 229 entidades patrocinantes, 190 entidades de gestión rural y 939 funcionarios Serviu/Seremi/Subsecretaría — [Cuadernillo](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- RM: 20 de 52 municipalidades con acceso (38%). Otras: Araucanía 32/32, Valparaíso 21/38 (55%), Biobío 30/33 (90%) — [Cuadernillo, Tabla 1](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- Registros de extranjeros en Conecta: 175.815 (Venezuela 49.460, Perú 46.988, Colombia 25.561) — [Cuadernillo, Imagen 4](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- El RSH de los grupos se conserva 36 meses en Conecta. La mayoría de registros individuales proviene de postulaciones; el registro directo por web es menos frecuente. Se afirma que no hay reclamos por registros sin consentimiento, y que el problema es la brecha y el analfabetismo digital. Muchos usuarios carecen de correo electrónico — [Cuadernillo](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- Interoperabilidad con SIAC, CRM y Ficha Única Ciudadana. Ejemplo de asistente virtual que "detecta indicadores emocionales en la voz" — [Cuadernillo](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf)
- Marco normativo: la Res. Ex. 1.824 vigente desde 18-12-2025 hace obligatoria la inscripción — [Res. Ex. 1.824](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf)
- La cuenta pública Seremi-Serviu RM 2026 cita Conecta solo de forma tangencial; no entrega cifras de uso — [PPT Cuenta Pública 2026](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/07/PPT-CUENTA-PUBLICA-2026-.pptx.pdf)

### Inferences
- El cuadernillo presenta una inconsistencia interna: el texto dice que la RM "no registra municipalidades con acceso", pero la Tabla 1 indica 20 de 52. El dato 20/52 coincide con el usado por el equipo; el texto parece un error.
- El cuadernillo menciona una "resolución del 2 de diciembre de 2024", pero la Res. 1.824 es del 2-dic-2025, así que es probable un error tipográfico del documento.
- Con 38% de acceso municipal en la RM, una parte de los municipios no puede ver ni cargar datos en Conecta, lo que apoya la utilidad de que las familias lleguen con su información preparada. No es un dato medido de descongestión.

### Gaps
- Cifras de 2026 de registros, municipios con convenio actualizados, derivaciones y usos del asistente virtual: no encontradas. Se revisaron cuadernillo, PPT cuenta pública 2026 Seremi-Serviu RM, nota Minvu 29-12-2025 y búsquedas web. No se leyó la cuenta pública nacional Minvu 2026 (PDF en minvu.gob.cl/wp-content/uploads/2026/06/Ministerio_de_ViviendaVF-0226.pdf) ni la Cuenta Pública participativa 2026 de Minvu en detalle.
- "Municipios con convenio" vs. "con acceso vigente": el cuadernillo habla de acceso condicionado a convenios, pero no entrega el número de convenios; no se asume que sean equivalentes.

## Notas para el equipo (hechos nuevos útiles)
- Contexto 2026: gobierno del Presidente José Antonio Kast; ministro de Vivienda Iván Poduje (cuenta pública Minvu 7-08-2026) — [Minvu](https://www.minvu.gob.cl/noticia/ministro-poduje-encabeza-cuenta-publica-2026-anunciando-un-ministerio-en-terreno-como-enfoque-de-su-gestion/). El cuadernillo de enero 2026 aún lleva al ministro Carlos Montes (gobierno anterior); conviene citar autoridades según fecha.
