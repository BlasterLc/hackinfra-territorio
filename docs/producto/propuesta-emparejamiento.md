# Emparejamiento de subsidios + simulación de vida

**Nombre propuesto: Habita** («Tu vida en cada casa»). Falta revisar marca (INAPI), dominio .cl y redes.
Evitar nombres con Rumbo, -verso o Conecta, que ya existen.

## Idea en una frase

La familia cuenta su situación y Habita le dice **qué subsidios le calzan y cómo sería su vida** en cada proyecto posible,
para quitar el ruido de elegir.

## Cómo funciona

1. **Entrada** por chat, formulario o voz: composición del hogar, edades, ingreso, ahorro, tramo del RSH, dónde trabajan o
   estudian, cómo se mueven. Los datos quedan en el navegador. No se pide RUT, ClaveÚnica, nombres ni dirección escrita.
2. **Emparejamiento:** una tabla de reglas por programa (DS1 tramos 1 a 4, DS49, DS19), cada regla con artículo o ficha,
   fuente y fecha. Cada requisito sale «según lo que ingresaste: se cumple / no se cumple / falta dato».
3. **Orden** por criterio propio: primero lo que ya tiene sin aplicar, luego los programas con menos requisitos faltantes.
   Nunca «calificas», «hay cupo» ni «te alcanza».
4. **Simulación de vida:** para cada proyecto DS19 cercano, tiempo de traslado de cada integrante (caminata por edad, calle,
   bus o Metro), costo mensual de transporte y cómo cambia frente a «tu vida hoy».
5. **Ficha lista** para la familia: requisitos que cumple, los que faltan, documentos y qué llamado esperar.

## Regla de llamados

Se muestra el programa si los requisitos coinciden, aunque no haya llamado abierto. Dice «sin llamado abierto ahora» y
ofrece avisar cuando se abra. Detalle en [../requisitos-subsidios](../requisitos-subsidios/README.md).

## Alcance mínimo para la entrega (domingo 13:00)

- Lista de requisitos por programa para 3 o 4 programas (DS1 tramos 1 y 3, DS49 y DS19 vulnerable).
- Simulación de traslado con los parámetros de [../traslados](../traslados/README.md) para los 111 proyectos DS19 de la RM.
- Ranking completo y voz solo si sobra tiempo.

## Límites que se mantienen

- El puntaje de postulación no se calcula.
- No se dice que el Serviu nos respalda ni que lo pidió.
- Las reglas se sacan de la fuente oficial, no de Rumbo a Casa.
- Las llaves van en `.env`, nunca en el repo.
