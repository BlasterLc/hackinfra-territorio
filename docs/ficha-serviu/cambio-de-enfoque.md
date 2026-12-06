# Cambio de enfoque: de «comparar» a «subsidio, ficha y después proyección»

**Proyecto:** Hogar Ideal (antes «¿Dónde puedo vivir?»).

## Qué cambia

La misión principal de la página pasa a ser **encontrar el subsidio adecuado, asesorar a la familia y dejar la ficha lista para el Serviu**. La comparación entre la vida de hoy y la vida en cada proyecto se mantiene, pero viene **después** y no es la bajada de la portada.

| Antes | Ahora |
|---|---|
| Portada: «Compara tu vida hoy con la vida en cada proyecto» | Portada: encuentra el subsidio que se ajusta a tu familia y deja tu ficha lista; después mira cómo cambiaría tu vida |
| La familia de ejemplo saltaba directo a Comparar | La familia de ejemplo parte en «Tu subsidio» |
| Datos de postulación (RSH, ahorro, subsidio) escondidos al final del formulario de vida | Van primero, en su propia pantalla |
| «Qué hago ahora» era un paso vacío al final | La ficha para el Serviu es el segundo paso |

## Nuevo orden

1. **Inicio:** elige cómo contar tu caso.
2. **Tu subsidio:** tres datos, y se muestra qué pide el programa, qué se cumple según lo declarado y qué falta.
3. **Tu ficha:** lo declarado, documentos que se llevan, lo que el Serviu comprueba, QR e impresión. Se abre en `/serviu`.
4. **Tu vida hoy:** casa, trabajo, colegio, gastos.
5. **Proyectos:** mapa y lista, hasta 3.
6. **Comparar:** hoy contra cada proyecto, con botón para volver a la ficha.

## Reglas que se mantienen

- Nunca «calificas», «hay cupo» ni «te alcanza»: siempre «según lo que declaraste».
- Los datos de la familia se quedan en su navegador; el QR lleva solo estados de requisitos, nunca valores, ubicaciones ni gastos.
- No se piden nombre, RUT, dirección escrita ni datos de menores.
- No decimos que el Serviu nos respalda ni nos pidió algo.

## Qué se suma

- **Consentimiento informado** antes de pedir datos de postulación (son datos sensibles): cuatro consentimientos separados, desmarcados y revocables, y un botón «Borrar mis datos». Ver [consentimiento-informado.md](consentimiento-informado.md).
- **Ficha más completa:** campos nuevos según lo que el Serviu verifica (tipo y vigencia del subsidio, ahorro acreditado, núcleo, no propiedad, subsidio usado antes, cédula y ClaveÚnica). Ver [que-comprueba-el-serviu.md](que-comprueba-el-serviu.md).
- **Más programas:** DS1 y DS49 con el aviso «sin llamado abierto ahora» (datos en el PR #7).

## Estado

| Pieza | Estado |
|---|---|
| Nuevo orden de pasos, pantalla de subsidio, ficha con QR y vista `/serviu`, nombre Hogar Ideal | Hecho en el PR #10, sin probar en navegador |
| Tabla de lo que comprueba el Serviu y borrador de consentimiento | Hecho en el PR #11, sin revisión legal |
| Pantalla de consentimiento y botón «Borrar mis datos» | Falta |
| Campos nuevos en la ficha (cambia `lib/tipos.ts`, contrato común: avisar a los tres computadores) | Falta |
| Programas DS1 y DS49 con aviso de llamado | Falta |

## Decisiones pendientes

1. ¿Se cambia el contrato de la ficha antes del congelamiento del domingo 11:00, o los campos nuevos quedan como «a comprobar» en la ficha?
2. Correo de contacto y responsable de los datos para el texto de consentimiento.
3. ¿Los consentimientos de resumen anónimo y de aviso de llamados entran después del domingo?
