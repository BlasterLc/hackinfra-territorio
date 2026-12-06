# Consentimiento informado y manejo seguro de datos

Borrador del equipo, **sin revisión legal**. La ficha para el Serviu usa datos de situación socioeconómica y, si se agregan los campos de [que-comprueba-el-serviu.md](que-comprueba-el-serviu.md), también de salud. Por eso el consentimiento va antes de pedir cualquier dato de postulación.

## Marco legal

- **Hoy rige la Ley 19.628.** La Ley 21.719 la reemplaza casi por completo. Estaba prevista para el 1-dic-2026, pero la [Ley 21.855](https://www.garrigues.com/node/16427) (Diario Oficial, 23-nov-2026) la aplazó al **15-oct-2027**. Esta fecha viene de una nota de un estudio jurídico: falta cotejarla con el Diario Oficial.
- **Diseñamos para el estándar de la Ley 21.719**, porque el producto vivirá bajo ella. Define el consentimiento como una manifestación de voluntad [libre, específica, inequívoca e informada](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf), dada con una declaración o una clara acción afirmativa. Revocable en cualquier momento, sin efecto retroactivo.
- **Son datos sensibles**, según el mismo texto, los que revelan la situación socioeconómica y los relativos a la salud. El tramo del RSH, el ahorro, el ingreso y la discapacidad entran ahí. Su tratamiento exige consentimiento expreso.
- **Menores:** el consentimiento para menores de 16 años lo dan sus representantes ([BCN](https://www.bcn.cl/leychile/navegar?idNorma=1209272)). La app no pide datos de menores, solo cuántas personas hay en el núcleo.

## Qué datos toca la app y a dónde van

| Dato | Dónde queda | Sale del dispositivo |
|---|---|---|
| Tramo del RSH, ahorro, subsidio sin aplicar y campos nuevos de la ficha | Solo en el navegador (`localStorage`) | No |
| Casa, destinos, horarios y gastos de la familia | Solo en el navegador | No |
| Enlace y QR para el Serviu | En el enlace, dentro del fragmento `#d=`, que el navegador no envía al servidor | Solo si la familia lo muestra o lo comparte |
| Lo que lleva el enlace | Estado de cada requisito, ids de proyectos y si hay subsidio sin aplicar | Idem |
| Escenarios «hoy» y «proyecto» (costos y horas) | Se envían a `/api/resumen`, que puede reescribirlos con el modelo Velum. **No incluyen datos de postulación.** | Sí, sin datos personales |
| Búsqueda de lugares y entorno | Se consultan por coordenadas o texto a servicios externos | Sí, sin identificar a la familia |

Hoy el navegador guarda la ficha completa **sin avisar ni ofrecer borrarla**. Hay que corregirlo antes de pedir más datos.

## Cuatro consentimientos separados

Cada uno va **desmarcado por defecto**, con su propia casilla, y no se agrupan en un «acepto todo». Rechazar los opcionales no limita el resto de la app.

| # | Para qué | ¿Obligatorio? | Datos | Cuándo se pide |
|---|---|---|---|---|
| C1 | Usar mis datos de postulación en este dispositivo para revisar requisitos y armar mi ficha | Sí, para «Tu subsidio» | Tramo RSH, ahorro, subsidio y los campos nuevos; algunos son sensibles | Antes de «Tu subsidio» |
| C2 | Generar un enlace y un QR con el estado de mis requisitos para mostrarlo en el Serviu | No | Solo estados y proyectos; sin valores | En «Tu ficha», al generar el código |
| C3 | Compartir mi resumen anónimo para estadísticas de demanda | No. **No existe todavía** | Comuna, tramo en rangos y programa de interés; sin nombre, RUT ni dirección | Solo cuando exista el servidor; antes hay que diseñarlo |
| C4 | Avisarme cuando se abra un llamado | No. **No existe todavía** | Correo o celular, más los requisitos que cumplo | Solo cuando exista el servidor |

**Voz y chat** (ElevenLabs): hoy están desactivados. Procesan la voz con un tercero, así que necesitan su propio consentimiento y su propio texto antes de activarse.

## Texto para la pantalla (borrador)

**Resumen (primera capa)**

> **Antes de empezar: tus datos son tuyos.**
> Para revisar qué pide el subsidio te pedimos datos de tu situación económica (como tu tramo del Registro Social de Hogares y tus ahorros). Son datos sensibles.
> - Se quedan **en este teléfono o computador**. No los enviamos a ningún servidor.
> - **No pedimos** tu nombre, RUT ni dirección.
> - Puedes **borrarlos cuando quieras** con el botón «Borrar mis datos».
> - Esto **no es una respuesta del Serviu** ni dice si calificas.
>
> ☐ Acepto que usen estos datos en mi dispositivo para revisar los requisitos y armar mi ficha.
>
> [Ver el detalle]

**Detalle (segunda capa)**

> **Quién trata tus datos:** el equipo de Hogar Ideal, un prototipo de hackatón. Contacto: [correo por definir].
> **Para qué:** revisar qué requisitos pide el subsidio según lo que declaras y preparar una ficha que tú decides mostrar.
> **Qué datos:** tramo del Registro Social de Hogares, ahorro, datos del subsidio que tengas y cuántas personas hay en tu núcleo. Si lo declaras, si alguien tiene movilidad reducida.
> **Dónde quedan:** solo en este navegador. Si cierras la sesión o cambias de dispositivo, no los recuperamos.
> **Con quién se comparten:** con nadie. Si generas el QR, el enlace lleva solo el estado de cada requisito y quien lo escanee ve eso.
> **Cuánto tiempo:** hasta que los borres o limpies los datos del navegador.
> **Tus derechos:** puedes ver, corregir, borrar y llevarte tus datos, y retirar tu consentimiento cuando quieras, sin dar motivos. Retirarlo no afecta lo ya hecho.
> **Importante:** lo que ingresas es declarado y no se verifica. El Serviu comprueba todo con tus documentos.

## Controles que debe tener la app

1. Pantalla de consentimiento antes de «Tu subsidio», con C1 desmarcada.
2. Guardar en el navegador la versión del texto y la fecha de aceptación; sin servidor.
3. Botón «Borrar mis datos» visible en toda la app: limpia `localStorage` y reinicia la ficha.
4. Sin consentimiento, no se muestran los campos de postulación; la app sigue sirviendo para explorar proyectos.
5. Preguntas de salud con la opción «prefiero decirlo en la oficina».
6. Nada de nombre, RUT, dirección escrita ni datos de menores, ni siquiera opcionales.
7. Nunca poner valores de postulación en un enlace, un registro (log) ni en lo que se envía al modelo.
8. Al agregar C3 o C4: servidor propio, datos mínimos, plazo de conservación, aviso a la persona y revocación con un clic. Hasta entonces, no ofrecerlos en pantalla.

## Pendiente

- Revisión legal del texto, sobre todo el uso de datos sensibles y la fecha de vigencia de la Ley 21.719.
- Cotejar la Ley 21.855 en el Diario Oficial.
- Definir el correo de contacto y quién responde por los datos.
- Decidir si C3 y C4 entran después del domingo.
