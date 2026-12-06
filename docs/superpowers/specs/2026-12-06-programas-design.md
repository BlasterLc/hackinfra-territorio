# Diseño: «¿A qué programa postulo?» (6-dic-2026)

Estado: **aprobado por el usuario el 6-dic**, con la instrucción de implementarlo directamente.

## Para qué
La pregunta que más se repite en la ventanilla del Serviu es a qué programa postular. Hoy la app solo evalúa
los requisitos del DS19. Esta pantalla responde por programa y deja el resultado en la ficha del Serviu.

## Alcance
- Programas: **DS19, DS49 (individual, comprar) y DS1 (tramos 1 a 4, comprar)**, Región Metropolitana.
- Fuera: DS52 (arriendo, sin fuente verificada), DS1 construir, otras regiones, capa DS49 en el mapa
  (propuesta aparte en `docs/propuestas/ds49.md`), proyectos DS1 (no hay datos abiertos con ubicación).
- No inventa nada: cada resultado cita su fuente. Nunca «calificas» ni «hay cupo».

## Dónde y cómo
- Dentro de «Tu subsidio», bajo el formulario: una tarjeta por programa con el estado (**cumple según lo
  declarado / no cumple / por revisar / falta dato**), el motivo en una línea, lo que falta saber y la fuente.
- DS19: la tarjeta lleva la lista de requisitos plegada y el camino sigue a «tu vida hoy».
- DS49 y DS1: se muestra el resultado y el enlace oficial, con el aviso «no tenemos proyectos de este programa».
- Preguntas nuevas, opcionales y con «no sé»: edad, cuenta de ahorro con 12 meses y, solo si el RSH es sobre 90%,
  ingreso mensual y personas del núcleo.
- La ficha del Serviu (QR) suma el estado por programa, sin valores personales.

## Reglas (fuente: `docs/requisitos-subsidios/programas.json` y `lib/requisitos.ts`)
- DS49: RSH hasta 40%, ahorro ≥10 UF, sin vivienda, 18+; haber usado antes un subsidio lo descarta.
- DS1: T1 ahorro ≥30 y RSH ≤60 (65+ hasta 90); T2 ≥40 y ≤80 (60+ hasta 90); T3 ≥80 y ≤90, o sobre 90 con tope
  de ingreso del llamado vigente; T4 ≥200 y ≤90. T1 a T3 piden cuenta con 12 meses. Un subsidio recibido y no
  usado no aparece en la norma leída: queda «por revisar».
- DS19: se resume desde los requisitos que ya evalúa `evaluarRequisitos`.
- Cuando una edad desconocida cambiaría el resultado, se pide la edad; si no cambia, no se pregunta.

## Alternativas descartadas
- Paso nuevo en el flujo: alarga el camino y la ficha ya reúne los datos en «Tu subsidio».
- Copiar las reglas de Rumbo a Casa: sus topes son de un llamado anterior y faltan tramo 4 y subsidio previo.
- Seguir el flujo de proyectos también para DS1: sin fuente de proyectos con ubicación, sería inventar.

## Límites que se dicen en pantalla
Lo declarado no está verificado; el Serviu confirma. Los topes de ingreso del tramo 3 cambian en cada llamado
(Res. Ex. 1650, segundo llamado 2026).
