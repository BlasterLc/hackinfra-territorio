# Requisitos de DS1 y DS49 (fichas oficiales de ChileAtiende)

Para la tabla de reglas del emparejamiento de subsidios. Fuente: fichas de ChileAtiende (Minvu),
leídas el 5-dic-2026. **No se usó Rumbo a Casa**: el diseño pide sacar las reglas desde la fuente
oficial. Los DS19 están en [../requisitos-ds19](../requisitos-ds19/README.md) (en revisión, PR #4).
Datos en [programas.json](programas.json); cada valor dice «no aparece» cuando la ficha no lo trae.

| Programa | Precio máx. (UF) | Subsidio (UF) | Ahorro mín. (UF) | Límite RSH | Actualización | Ficha |
|---|---|---|---|---|---|---|
| DS1 tramo 1, comprar | 1.100 (1.200 en zonas extremas) | 600 promedio | 30, disponibles al 30-oct-2026 | Hasta 60%; mayores de 65, hasta 90% | 03-nov-2026 | [19094](https://www.chileatiende.gob.cl/fichas/19094) |
| DS1 tramo 2, comprar | 1.600 (1.800 en zonas extremas) | 450 promedio | 40, al 30-oct-2025 | 80%; mayores, 90% | 01-dic-2025 (**desactualizada**) | [5172](https://www.chileatiende.gob.cl/fichas/5172) |
| DS1 tramo 2, construir | 1.600 | 600 a 750 según región | 30, al 30-oct-2025 | Sobre 90%, límite de renta (monto no aparece) | 01-dic-2025 (**desactualizada**) | [81721](https://www.chileatiende.gob.cl/fichas/81721) |
| DS1 tramo 3, comprar | 2.200 (2.600 en zonas extremas) | 270 promedio | 80, al 30-oct-2026 | Sobre 90%, límite de renta (monto no aparece) | 26-oct-2026 | [5436](https://www.chileatiende.gob.cl/fichas/5436) |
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

## Cuidado

- **Las fichas de DS1 tramo 2 son de diciembre de 2025** y su postulación ya cerró: el ahorro y el límite
  de RSH de 2026 no están confirmados. El tramo 1 pide 30 UF y el 3, 80 UF; según un folleto de mayo de
  2026 citado en la investigación del DS19, el tramo 2 pediría 40 UF, pero no lo verificamos.
- **No aparecen en ninguna ficha:** vigencia del certificado, subsidio previo en DS1, requisito de
  crédito hipotecario en DS1 y el monto del límite de renta sobre el 90% del RSH. Hay que tomarlos del
  texto del decreto y de las resoluciones del llamado de 2026.
- **DS49 individual:** la ficha de comprar dice que el llamado de agosto de 2025 «no se realizará» en la
  fecha programada. Confirmar si hay llamado vigente antes de mostrarlo como opción.
- Los topes de precio y montos son los de cada ficha; en zonas extremas son mayores.
- Las fichas son de lectura única y pueden cambiar con cada llamado: la app debe mostrar la fecha de
  actualización junto a cada requisito.

## Falta

- Ficha de DS1 tramo 3, construir; fichas de arriendo y de DS10 (rural) si se incluyen.
- Texto del DS1 en Ley Chile y resolución del llamado de 2026 (RSH, renta, vigencia, subsidio previo).
- Ficha vigente del DS49 colectivo y de los llamados DS19 (ver [../requisitos-ds19](../requisitos-ds19/README.md)).
