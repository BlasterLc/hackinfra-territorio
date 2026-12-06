// Textos de consentimiento y de «Tus datos». Borrador del equipo, sin revisión legal.
// Cambiar cualquiera obliga a subir VERSION_TEXTO en consentimiento.ts.
import type { Cual } from './consentimiento'

export type Consentir = { resumen: string[]; casilla: string; detalle: string[] }

export const CONSENTIMIENTOS: Record<Cual, Consentir> = {
  dictado: {
    resumen: [
      'Si quieres, puedes decirle a la voz o al chat tu tramo, tu ahorro y tus respuestas sobre el subsidio, en vez de llenar el formulario.',
      'Eso es información económica sensible y pasa por ElevenLabs, un servicio externo. Su texto queda guardado allí hasta 30 días.',
      'Si no lo aceptas, esas preguntas se responden solo en el formulario y el asistente no las pide.',
    ],
    casilla: 'Quiero dictar mis datos de postulación por voz o chat, sabiendo que pasan por ElevenLabs.',
    detalle: [
      'Qué datos: tramo del Registro Social de Hogares, ahorro, subsidio previo, si alguien del núcleo es dueño de una vivienda, cédula vigente, ClaveÚnica (nunca la clave) y Minvu Conecta.',
      'No digas tu RUT, nombres ni dirección. Puedes retirar este permiso en «Tus datos»; lo ya dicho en una conversación se borra a los 30 días.',
    ],
  },
  postulacion: {
    resumen: [
      'Para revisar qué pide el subsidio te pedimos datos de tu situación económica, como tu tramo del Registro Social de Hogares y tus ahorros. Son datos sensibles.',
      'Se quedan en este teléfono o computador. No los enviamos a ningún servidor, salvo que más adelante aceptes dictarlos por voz o chat.',
      'No pedimos tu nombre, RUT ni dirección.',
      'Puedes borrarlos cuando quieras desde «Tus datos».',
      'Esto no es una respuesta del Serviu ni dice si calificas.',
    ],
    casilla: 'Acepto que usen estos datos en mi dispositivo para revisar los requisitos y armar mi ficha.',
    detalle: [
      'Quién trata tus datos: un prototipo de hackatón, «¿Dónde puedo vivir?».',
      'Para qué: revisar qué requisitos pide el subsidio según lo que declaras y preparar una ficha que tú decides mostrar.',
      'Qué datos: tramo del Registro Social de Hogares, ahorro, datos del subsidio que tengas, y si alguien del núcleo es dueño de una vivienda, si tienen cédula vigente, ClaveÚnica (nunca la clave) o inscripción en Minvu Conecta.',
      'Dónde quedan: solo en este navegador. Si cambias de dispositivo, no los recuperamos.',
      'Con quién se comparten: con nadie, salvo que aceptes dictarlos por voz o chat (ElevenLabs). Si generas el código QR, el enlace lleva solo el estado de cada requisito.',
      'Cuánto tiempo: hasta que los borres o limpies los datos del navegador.',
      'Tus derechos: puedes ver, corregir y borrar tus datos, y retirar tu consentimiento cuando quieras, sin dar motivos. Retirarlo no afecta lo ya hecho.',
      'Importante: lo que ingresas es declarado y no se verifica. El Serviu comprueba todo con tus documentos.',
    ],
  },
  qr: {
    resumen: [
      'El código y el enlace llevan solo el estado de cada requisito (cumple según lo declarado, no cumple, falta dato o por revisar), los proyectos que elegiste y si dijiste tener un subsidio sin aplicar.',
      'No llevan montos, ubicaciones ni horarios.',
      'Quien lo escanee verá este resumen. Lo muestras o lo imprimes tú.',
    ],
    casilla: 'Acepto generar un enlace y un código QR con ese resumen para mostrarlo en el Serviu.',
    detalle: [
      'El resumen viaja dentro del propio enlace, en la parte que el navegador no envía a ningún servidor. Cualquiera que tenga el enlace puede ver ese resumen.',
      'Para dejar de usarlo, deja de compartirlo: no queda guardado en ningún lado nuestro.',
    ],
  },
  voz: {
    resumen: [
      'Lo que digas o escribas en voz y chat pasa por ElevenLabs, un servicio externo, para que el asistente te entienda y responda.',
      'El asistente anota lugares, horarios y gastos de vivienda. No le digas tu RUT, nombres ni dirección.',
      'Los datos de postulación (tramo, ahorro, subsidio) no se dicen aquí salvo que en «Tu subsidio» aceptes dictarlos; si no, se completan en el formulario.',
      'Si prefieres no usar un tercero, el formulario hace lo mismo.',
    ],
    casilla: 'Acepto que lo que diga o escriba pase por ElevenLabs.',
    detalle: [
      'Configuramos el asistente para no grabar tu voz. El texto de la conversación queda guardado en ElevenLabs hasta 30 días y después se borra; ElevenLabs lo trata según sus propias condiciones.',
      'Puedes terminar la conversación en cualquier momento y seguir con el formulario sin perder lo anotado.',
    ],
  },
}

export const TUS_DATOS: { titulo: string; puntos: string[] }[] = [
  { titulo: 'Qué se guarda y dónde', puntos: [
    'Tu ficha, los proyectos que elegiste y tus consentimientos quedan solo en este navegador. No tenemos cuentas ni base de datos.',
    'Si cambias de dispositivo o limpias el navegador, se pierden.',
  ] },
  { titulo: 'Qué sale de tu equipo', puntos: [
    'Las coordenadas de tu casa, y del destino de quien trabaja, se envían a nuestro servidor (Cloudflare), que consulta paraderos de Red Movilidad (vía Croma) y áreas de riesgo (Minvu). Nosotros no las guardamos.',
    'Lo que buscas en «dónde viven» y en los destinos (una calle con su comuna, una estación o un lugar) se consulta con esos mismos servicios y con OpenStreetMap. Quitamos el número de la calle antes de consultar y redondeamos el punto a unos 100 metros.',
    'El mapa base (OpenFreeMap) recibe qué zona estás mirando.',
    'Para redactar el resumen enviamos solo el nombre del proyecto, el costo mensual de moverse y las horas al mes; un modelo (Velum) reescribe ese texto.',
    'Si usas voz o chat, lo que dices o escribes pasa por ElevenLabs.',
    'El tramo del Registro Social, el ahorro, el subsidio y las demás respuestas de «Tu subsidio» no salen de tu equipo, salvo que aceptes dictarlos por voz o chat: entonces pasan por ElevenLabs.',
  ] },
  { titulo: 'Qué no pedimos', puntos: [
    'Nombre, RUT, dirección escrita ni la clave de ClaveÚnica.',
    'Sí pedimos dónde estudia y a qué hora quien estudia, que puede ser un menor. No pedimos su nombre ni su edad; si prefieres, marca solo un punto cercano al colegio.',
  ] },
]
