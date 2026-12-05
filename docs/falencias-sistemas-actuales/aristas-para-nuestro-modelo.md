# Aristas aplicables a «¿Dónde puedo vivir?»

Cada falencia de los sistemas actuales convertida en una decisión para nuestro producto o pitch.
Códigos: **MC** = Minvu Conecta ([detalle](minvu-conecta.md)), **B** = BancoEstado
([detalle](bancoestado.md)). Estado: **Diseño** = ya está en el
[diseño](../superpowers/specs/2026-12-05-donde-puedo-vivir-design.md); **Propuesta** = cabe si
sobra tiempo; **Visión** = va en el pitch, no en el código de mañana; **Decidir** = choca con el diseño.

## Matriz

| Falencia | Arista para nuestro modelo | Estado | Prioridad domingo |
|---|---|---|---|
| Nadie dice dónde vivir ni muestra el entorno (MC1, B2) | Comparación «tu vida hoy» contra cada proyecto: traslados, costo de moverse, salud, colegios, riesgo | Diseño | Alta: es el producto |
| Recomendaciones poco realistas; nadie dice cuánto alcanza (MC2, B5) | Requisitos con fuente: cumple, no cumple o falta dato. Aviso si un tramo exige crédito | Diseño (DS19) y Propuesta (aviso de tramo) | Alta |
| Barrera digital: ClaveÚnica, encuesta o cuenta (MC3, MC5, B3) | Sin cuenta ni RUT, datos en el navegador, formulario por niveles de menos de un minuto | Diseño | Alta |
| Datos autodeclarados con errores; regiones que no confían (MC6, MC10) | Cada cifra con fuente y fecha; respuestas que citan el decreto o la guía, recuperados con Chroma | Diseño (fuentes) y Propuesta (Chroma del equipo) | Alta |
| No confirma cupos (B4) | Decirlo en pantalla: «confirma disponibilidad con la inmobiliaria o el Serviu» | Diseño | Alta |
| Cobertura parcial: ~100 proyectos de 8 inmobiliarias, o lo que suben al portal (B7, B11) | Todos los DS19 de la capa oficial del Minvu en la RM, sin filtrar por banco ni inmobiliaria | Diseño | Alta |
| Casaverso no integra subsidios habitacionales (B6) | Requisitos DS19 desde la fuente oficial | Diseño | Alta |
| Avisos por correo que no llegan (MC4) | Ficha para compartir o imprimir | Diseño | Media |
| No es una solución; embudo comercial (MC7, B9) | Siguiente paso neutral: inscribirse en Minvu Conecta (obligatorio), ir a la sala de ventas o al Serviu, y usar el simulador del banco solo si necesita crédito | Propuesta | Media |
| El asistente no recomienda; funciones prometidas (MC15, B8) | El modelo explica la comparación con cifras ya calculadas por el código; no inventa | Diseño | Media |
| Necesidades poco representadas (MC14) | Marcar en el formulario si hay adulto mayor o discapacidad, para destacar consultorio y accesibilidad | Propuesta | Baja |
| Brecha digital profunda (MC3) | Consulta por voz con ElevenLabs, como propone el PDF del equipo | **Decidir:** el diseño la deja fuera | Solo si el flujo completo funciona antes de las 03:00 |
| Baja cobertura municipal y acceso por convenio (MC8, MC9) | Vista para municipios con datos públicos, sin convenio | Visión | Lámina |
| Mide demanda, no necesidad; panel en transición; la oferta manda; nadie devuelve demanda (MC11, MC12, MC13, B12) | Mapa de brechas: 27 de 52 comunas de la RM sin DS19 nuevo desde 2023, más demanda revelada anónima | Visión (el dato ya está en [datos](../datos/05-oferta-aplicable.md)) | Lámina |
| Incentivo comercial del banco (B13) | Herramienta neutral: no cobramos por derivar; el modelo de negocio es para municipios y gremios | Visión | Pitch |
| Solo vivienda nueva (B7) | Vivienda usada con DS1 | Fuera de alcance | Después del evento |

## Decisiones para el equipo

1. **Voz:** el PDF del equipo la pone como respuesta a la brecha digital; el diseño la excluye. Propuesta:
   mantenerla fuera del MVP y mostrarla solo si el flujo completo está estable antes de las 03:00.
2. **Chroma para citar fuentes:** el PDF lo propone para el producto. Encaja con «cada dato con su
   fuente». Usar embeddings multilingües, como advierte el mismo PDF.
3. **Derivación final:** agregar al resumen un bloque «qué hacer ahora» con Minvu Conecta, la sala de
   ventas y el Serviu.

## Frase para el pitch

«Minvu Conecta te dice a qué programa postular. BancoEstado te muestra proyectos para darte un
crédito. Nadie te muestra cómo sería tu vida en cada opción. Esa es la capa que falta, y la
construimos con datos oficiales, sin pedirte cuenta y citando siempre la fuente.»

## Cuidado al decirlo

- No decir que BancoEstado «no muestra entorno» como hecho cerrado: es una ausencia en lo publicado;
  verificarlo a mano antes (ver pendientes en [bancoestado.md](bancoestado.md)).
- Reconocer lo que hacen bien (mapa, precio en UF, simulador, IA). El jurado valora la honestidad.
