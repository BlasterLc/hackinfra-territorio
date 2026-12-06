# Requisitos de DS1 y DS49 (fichas oficiales de ChileAtiende)

Para la tabla de reglas del emparejamiento de subsidios. Fuente: fichas de ChileAtiende (Minvu),
leídas el 5-dic-2026. **No se usó Rumbo a Casa**: el diseño pide sacar las reglas desde la fuente
oficial. Los DS19 están en [../requisitos-ds19](../requisitos-ds19/README.md) (en revisión, PR #4).
Datos en [programas.json](programas.json); cada valor dice «no aparece» cuando la ficha no lo trae.

| Programa | Precio máx. (UF) | Subsidio (UF) | Ahorro mín. (UF) | Límite RSH | Actualización | Ficha |
|---|---|---|---|---|---|---|
| DS1 tramo 1, comprar | 1.100 (1.200 en zonas extremas) | 600 promedio | 30, disponibles al 30-oct-2026 | Hasta 60%; mayores de 65, hasta 90% | 03-nov-2026 | [19094](https://www.chileatiende.gob.cl/fichas/19094) |
| DS1 tramo 2, comprar | 1.600 (1.800 en zonas extremas) | 450 promedio | 40, al 30-oct-2026 (Res. 1.650) | 80%; 60+ hasta 90% | ficha 01-dic-2025; valores 2026 en Res. 1.650 | [5172](https://www.chileatiende.gob.cl/fichas/5172) |
| DS1 tramo 2, construir | 1.600 | 600 promedio (Res. 1.650) | 30, al 30-oct-2026 | 80%; 60+ hasta 90% | ficha 01-dic-2025; valores 2026 en Res. 1.650 | [81721](https://www.chileatiende.gob.cl/fichas/81721) |
| DS1 tramo 3, comprar | 2.200 (2.600 en zonas extremas) | 270 promedio | 80, al 30-oct-2026 | Con RSH; sobre 90%, tope de ingreso (abajo) | 26-oct-2026 | [5436](https://www.chileatiende.gob.cl/fichas/5436) |
| DS49 individual, comprar construida | 950 | Base de 314, según comuna, más 200 por ubicación urbana | 10 | 40% | 29-jul-2025 | [37960](https://www.chileatiende.gob.cl/fichas/37960) |
| DS49 individual, construir | no aparece | Base más complementarios, no aparece el monto | 10 | 40% | 24-abr-2023 (**desactualizada**) | [82745](https://www.chileatiende.gob.cl/fichas/82745) |

## Requisitos comunes

- **Edad:** 18 años o más (todas).
- **Extranjeros:** cédula con residencia definitiva (DS1) o certificado de permanencia definitiva (DS49).
- **Vivienda:** no tener una vivienda ni un sitio con destino habitacional (DS1); no tener vivienda ni
  ser beneficiario de otro subsidio habitacional (DS49).
- **Cuenta de ahorro:** al menos 12 meses de antigüedad (DS1).
- **DS49, núcleo familiar:** debe estar acreditado en el RSH. Se puede postular sin núcleo si hay
  discapacidad, 60 años o más, pertenencia a pueblo indígena, viudez o víctimas reconocidas de prisión
  política o tortura. El titular de la cuenta de ahorro no puede ser el cónyuge o conviviente civil.
- **DS49, comprar:** vivienda construida y sin deuda hipotecaria.

## Tramo 3 construir y tramo 4 (nuevos)

| Programa | Precio máx. | Subsidio | Ahorro | RSH | Fuente |
|---|---|---|---|---|---|
| DS1 tramo 3, construir | 2.200 UF | 400 UF promedio | 50 UF | con RSH; sobre 90%, tope de ingreso | ficha [83931](https://www.chileatiende.gob.cl/fichas/83931), Res. Ex. 1.650 |
| DS1 tramo 4, comprar (DS 65/2026) | no aparece | 410 UF promedio | 200 UF, sin 12 meses de antigüedad | RSH obligatorio; hasta 90% sin límite de ingreso | Res. Ex. 1.649 (22-oct-2026) |

Los valores 2026 de tramo 2 (ahorro 40 UF comprar y 30 UF construir, RSH 80%, subsidio 450 y 600 UF) salen de la
Res. Ex. 1.650, así que ya no quedan «por confirmar».

## Cuatro datos que faltaban

- **Vigencia del certificado:** 21 meses desde la emisión (art. 28 del DS1). Se puede cobrar hasta 18 meses después del
  vencimiento y, con causa, hasta 180 días más; el total no pasa de 60 meses (art. 36).
- **Subsidio previo:** no puede postular quien ya obtuvo y aplicó un subsidio o una vivienda (art. 17 e), ni quien tiene un
  certificado vigente (art. 17 b) ni quien postula a otro programa, salvo arriendo DS52 (art. 17 c). Hay excepciones en el
  art. 18 (vivienda destruida por terremoto o incendio, ciertos divorcios, víctimas de prisión política). El caso de un
  subsidio recibido y no usado **no aparece** en el texto leído: marcarlo «falta dato».
- **Crédito:** el tramo 1 no pide financiamiento complementario; los tramos 2 y 3 piden preaprobación con menos de 60 días
  (art. 16 d), pero los llamados 2026 la eximen en adquisición, igual que el tramo 4.
- **Límite de renta sobre el 90% del RSH** (tramo 3, segundo llamado 2026, ingreso neto mensual del núcleo):

| Núcleo | Grupo a (RM, Valparaíso, Coquimbo, O'Higgins, Maule, Ñuble, Biobío, Araucanía, Los Ríos, Los Lagos) | Grupo b (zonas extremas) |
|---|---|---|
| 1 persona | $2.056.547 | $2.673.511 |
| 2 personas | $2.879.166 | $3.496.130 |
| 3 personas | $3.208.214 | $3.825.177 |
| 4 o más | $3.537.261 | $4.154.225 |

Hasta el 90% no hay límite de ingreso. **Los topes cambian en cada llamado** (en el primero eran $1.992.086 y
$3.426.388 para 1 y 4 o más personas en el grupo a): deben ser un parámetro con fecha y fuente, no un número fijo.

## Regla del producto: opciones sin llamado abierto

Si la familia cumple los requisitos de un programa, se muestra como opción **aunque no haya un llamado abierto**. La tarjeta
dice «sin llamado abierto ahora» y ofrece avisar cuando se abra (el aviso sin RUT ni nombre: correo o celular, o
solo en el navegador). Cada programa guarda el estado del llamado (abierto, cerrado, sin fecha) con su fuente. Nunca
«calificas» ni «hay cupo»: es «según lo que ingresaste, se cumplen estos requisitos».

## Cuidado

- El texto del DS1 es la copia del Minvu (sitio minvu.gob.cl): puede no incluir modificaciones recientes, como el tramo 4
  del DS 65 de 2026. Ley Chile no tenía el DS1 en la base consultada. Hay que cotejarlo antes del lanzamiento.
- Las fichas de ChileAtiende de DS1 tramo 2 y de DS49 construir siguen con fecha de 2025 y 2023; los valores 2026 del tramo 2
  salen de la resolución.
- **DS49 individual:** la ficha de comprar dice que el llamado de agosto de 2025 «no se realizará»; se muestra como opción
  sin llamado abierto, según la regla de arriba.
- Montos y topes son de cada ficha o resolución; en zonas extremas son mayores.
- Cada requisito debe mostrar la fecha de la fuente.

## Falta

- Precio máximo del tramo 4 y grupo de regiones de su tope de ingreso (el texto leído da $2.673.511 para 1 persona).
- Subsidio recibido y no usado: confirmar con el decreto vigente o con el Serviu.
- Fichas de arriendo y DS10 (rural) si se incluyen; DS49 colectivo y llamados DS19 (ver [../requisitos-ds19](../requisitos-ds19/README.md)).
