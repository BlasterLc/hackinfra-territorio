# Comunas piloto: presión por vivienda con cifras

Respaldo para elegir 2 o 3 comunas donde probar el producto con municipios. Cifras de las 52 comunas en
[comunas-piloto.csv](comunas-piloto.csv), generado por [comunas_piloto.py](comunas_piloto.py) a partir de la tabla D de
[09](09-subsidios-deficit-rsh-croma.md) (déficit del Censo 2024) y de [comunas-rm.csv](comunas-rm.csv) (DS19, DS49 y campamentos).
Del 5-dic-2026, **sin revisión humana**.

## Lo que no hay: consultas repetidas

**No existe cifra pública de consultas en las oficinas municipales de vivienda, ni del Serviu por comuna.** Lo único oficial
es el total del Serviu RM, 89.520 atenciones en 2025, sin desglose por comuna ni por tema ([10](10-institucional-y-legal-croma.md)).
Por eso la presión se mide con lo que sí hay: hogares en déficit, hogares allegados y viviendas subsidiadas nuevas.
**El piloto debe medir las consultas** (ver abajo); mientras tanto no se afirma ninguna cifra de consultas por comuna.

## Regla para elegir

Una comuna entra al piloto si cumple las tres:

1. **Presión alta:** el déficit cuantitativo es 15% o más de sus hogares (RM: 9,2%).
2. **Volumen:** al menos 6.000 hogares en déficit, para poder medir un efecto.
3. **Poca oferta nueva:** menos de 5 viviendas DS19 o DS49 declaradas desde 2023 por cada 100 hogares en déficit (RM: 16,2).

Cumplen las tres cinco comunas:

| Comuna | Déficit (hogares) | % de hogares | Allegados + núcleos hacinados | Hogares en campamentos | Viviendas DS19 + DS49 nuevas | Cada 100 del déficit |
|---|---|---|---|---|---|---|
| Estación Central | 12.348 | 18,2% | 4.979 | 177 | 512 (0 + 512) | 4,1 |
| Recoleta | 9.138 | 16,4% | 5.116 | 13 | 214 (148 + 66) | 2,3 |
| Independencia | 7.502 | 16,5% | 2.763 | 0 | 99 (0 + 99) | 1,3 |
| Conchalí | 6.478 | 15,9% | 5.031 | 41 | 298 (148 + 150) | 4,6 |
| Cerro Navia | 6.328 | 15,1% | 4.796 | 845 | 0 | 0,0 |
| **Región Metropolitana** | 238.878 | 9,2% | 149.640 | 16.799 | 38.636 | 16,2 |

Quedan fuera por no llegar a 15%: Quinta Normal (14,3%, y con más oferta nueva: 30 viviendas por cada 100 del déficit), Pedro Aguirre Cerda (14,0%) y
Lo Prado (13,3%). San Ramón (19,5%, el más alto) y Lo Espejo (15,2%) no llegan a 6.000 hogares en déficit.

## Recomendación: tres comunas

Las cinco cumplen la regla; para elegir tres se prefiere que cada una muestre una situación distinta:

| Comuna | Qué muestra | Cifra que la respalda |
|---|---|---|
| **Estación Central** | La mayor presión en volumen: hacinamiento en viviendas que no se pueden ampliar | 12.348 hogares en déficit; 7.090 viviendas hacinadas no ampliables; ningún proyecto DS19 desde 2023 |
| **Recoleta** | Allegamiento fuerte y una oferta DS19 puntual: se puede demostrar la comparación | 5.116 hogares allegados o en núcleos hacinados; un proyecto DS19 (148 viviendas, Patio Buenos Aires) |
| **Cerro Navia** | Campamentos y ninguna oferta nueva; es la comuna de la familia de ejemplo | 845 hogares en campamentos; 0 viviendas DS19 y DS49 nuevas; 15,1% de déficit |

De reserva, **Conchalí**: 5.031 hogares allegados o en núcleos hacinados y un proyecto DS19 (148 viviendas).

Cuidado al decirlo: «ningún proyecto DS19 ni DS49 declarado desde 2023», no «no hay vivienda con subsidio». Los DS49 son de
comités y no se compran como un DS19.

## Qué medir en el piloto

Para cambiar «presión estimada» por «consultas repetidas» hay que pedir o registrar, por comuna y mes:

- Atenciones en la oficina municipal de vivienda y cuántas son la misma pregunta (cómo postular, requisitos, estado).
- Fichas completadas con la herramienta y cuántas llegan al Serviu con requisitos ya revisados.
- Tiempo de atención de un caso con y sin ficha.

Una solicitud de Transparencia al Serviu RM por atenciones por comuna y tema podría dar la línea base.

## Cuidados

- El déficit es el de la tabla del Minvu de octubre de 2025; el INE rectificó el total el 4-dic-2025 y algunas comunas
  difieren en pocos casos (ver nota en [09](09-subsidios-deficit-rsh-croma.md)).
- Las viviendas DS19 y DS49 son las **declaradas** desde 2023 en las capas del Minvu; no son cupos libres.
- El déficit mide hogares, no consultas; no se debe presentar como demanda de atención.
- Los hogares en campamentos son del catastro Minvu 2026 (campo `HOGARESCAT`).
