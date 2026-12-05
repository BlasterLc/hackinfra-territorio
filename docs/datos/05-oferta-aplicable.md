# Oferta aplicable a subsidios: dónde hay, dónde falta y cómo generarla

## 1. La oferta DS19 en la RM está concentrada y lejos del centro

Datos de la capa `Subsidios_DS19` del Minvu (geoide.minvu.cl), proyectos de la RM declarados
desde 2023, consultados el 5-dic-2026. Detalle en [ds19-rm-desde-2023.csv](ds19-rm-desde-2023.csv).

| Cifra | Valor | Tipo |
|---|---|---|
| Proyectos DS19 en la RM declarados desde 2023 | 82 (76 si los 6 pares de filas idénticas son duplicados) | Dato (por verificar con script) |
| Viviendas en esos proyectos | 18.320 (16.768 sin posibles duplicados) | Dato (por verificar) |
| Viviendas en proyectos **sin inicio de obras** | 10.196 (55,7%) | Cálculo |
| Comunas de la RM **sin ningún proyecto DS19** declarado desde 2023 | **27 de 52** | Cálculo |
| Viviendas concentradas en 5 comunas (Cerrillos, San Bernardo, Buin, Melipilla, Quilicura) | 47,2% | Cálculo |

Comunas sin proyecto DS19 declarado desde 2023: Santiago, Cerro Navia, Estación Central,
Huechuraba, Independencia, La Granja, La Reina, Lo Barnechea, Lo Espejo, Lo Prado, Macul,
Ñuñoa, Pedro Aguirre Cerda, Providencia, San Ramón, Vitacura, Pirque, San José de Maipo,
Tiltil, Calera de Tango, Alhué, Curacaví, María Pinto, San Pedro, Talagante, El Monte,
Isla de Maipo.

| Comuna | Proyectos | Viviendas |
|---|---|---|
| Cerrillos | 5 | 2.397 |
| San Bernardo | 9 | 1.824 |
| Buin | 7 | 1.626 |
| Melipilla | 9 | 1.565 |
| Quilicura | 5 | 1.240 |
| Lampa | 5 | 1.205 |
| Maipú | 7 | 1.126 |
| Pudahuel | 4 | 1.011 |
| La Florida | 2 | 928 |
| Puente Alto | 3 | 742 |
| La Cisterna | 3 | 709 |
| Renca | 4 | 698 |
| El Bosque | 2 | 520 |
| San Miguel | 2 | 442 |
| Colina | 3 | 356 |
| Otras 10 comunas | 1 a 2 c/u | 1.931 |

**Si se suma el DS49** (proyectos de comités del Serviu), solo 12 de 52 comunas no tienen ni DS19
ni DS49 nuevos desde 2023. Detalle por comuna en [07-comunas-rm.md](07-comunas-rm.md).

Cuidado al decirlo: solo cuenta DS19 declarados desde 2023; hay proyectos anteriores y oferta
DS1 de mercado. Decir «desde 2023, más de la mitad de las comunas de la RM no tiene ningún
proyecto DS19 nuevo», no «no hay vivienda con subsidio».

## 2. Hay viviendas sin vender, pero no al precio de los subsidios

| Cifra | Tipo | Fuente |
|---|---|---|
| **99.613** viviendas nuevas sin vender en el país (ago-2026); 89,4% bajo 6.000 UF | Dato | Gobierno vía Portal Innova ([1](https://portalinnova.cl/?p=260950)) |
| 70% del stock nacional de viviendas nuevas está bajo 4.000 UF | Dato (Inciti, dic-2025) | Emol ([2](https://www.emol.com/noticias/Economia/2025/12/06/1185156/acceso-vivienda-uf.html)) |
| Departamento nuevo, segmento sin subsidio (ene-jul 2026): Lampa 41 UF/m², San Bernardo 46, Estación Central 61 | Dato | La Tercera ([3](https://www.latercera.com/pulso/noticia/sube-venta-de-departamentos-nuevos-en-la-rm-y-en-tres-comunas-el-precio-ya-supera-las-uf-100-por-metro-cuadrado/)) |
| Precios por comuna van de 41,1 UF/m² (departamentos en Lampa) a 135 UF/m² (casas en Vitacura) | Dato (NielsenIQ, ene-sep 2026) | G5 Noticias ([4](https://g5noticias.cl/?p=938708)) |
| Ago-2026: ventas de departamentos con subsidio −6,9%; casas con subsidio +8,5%; casas bajo 2.200 UF +39,7% | Dato (TOCTOC) | Emol ([5](https://www.emol.com/noticias/Economia/2026/10/09/1213718/viviendas-departamentos-venta-santiago-toctoc.html)) |

**Cuántos m² alcanza cada tope DS1 (cálculo, departamento nuevo):**

| Tope | Lampa (41 UF/m²) | San Bernardo (46) | Estación Central (61) |
|---|---|---|---|
| Tramo 1: 1.100 UF | 27 m² | 24 m² | 18 m² |
| Tramo 2: 1.600 UF | 39 m² | 35 m² | 26 m² |
| Tramo 3: 2.200 UF | 54 m² | 48 m² | 36 m² |

Topes DS1: ChileAtiende ([6](https://www.chileatiende.gob.cl/fichas/19094)).
El stock existe, pero los tramos bajos casi no tienen oferta nueva de mercado ni siquiera en
las comunas más baratas.

## 3. Demanda: dónde está la necesidad

- Casi la mitad del déficit nacional (48,5%, 238.878 viviendas) está en la RM
  ([7](https://www.latercera.com/nacional/noticia/censo-2024-deficit-habitacional-disminuye-y-alcanza-las-491804-viviendas/)).
- No encontramos el déficit por comuna en formato abierto; el Minvu lo calculó con el Censo 2024 y
  Déficit Cero publica análisis comunales. Pendiente para el mapa de brechas.

## 4. Instrumentos que ya existen para generar oferta

| Instrumento | Qué aporta | Fuente |
|---|---|---|
| Llamados DS19 | 124 proyectos seleccionados en el llamado nacional 2025; llamado especial 2026 vigente | Minvu ([8](https://www.minvu.gob.cl/wp-content/uploads/2026/06/Ministerio_de_ViviendaVF-0226.pdf), [9](https://www.minvu.gob.cl/postulacion/llamado-especial-a-concurso-ano-2026-para-proyectos-habitacionales-ds-19/)) |
| Incentivo DS19 por localización | Premia proyectos en zonas de comunas centrales y pericentrales | Minvu ([10](https://www.minvu.gob.cl/beneficio/vivienda/informacion-para-entidades-desarrolladoras-inmobiliarias-constructoras-interesadas-en-participar-en-llamados-a-concurso-de-proyectos-ds-19/)) |
| DS19 abierto a otros subsidios | Familias con DS1 o DS49 pueden comprar en proyectos DS19 si hay unidades a su valor | Minvu ([11](https://www.minvu.gob.cl/beneficio/vivienda/informacion-para-familias-con-o-sin-subsidio-interesadas-en-incorporarse-a-proyectos-ds-19/)) |
| Proyectos Serviu (Res. 1.824) | Al menos 15% para familias individuales; prioridad a subsidios sin aplicar | D.O. ([12](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf)) |
| Tramo 4.000 del DS1 | 5.000 cupos, aporte de 400 UF, vivienda nueva o usada | Portal Innova ([1](https://portalinnova.cl/?p=260950)) |
| Exención de IVA, Ley 21.850 | Primera venta de vivienda nueva, desde el 1-dic-2026 por un año; efecto depende del traspaso a precio | Portal Innova ([1](https://portalinnova.cl/?p=260950)) |
| Portal de oferta Minvu para DS1 tramos 2 y 3 | 150 UF adicionales en viviendas del portal | Minvu ([13](https://www.minvu.gob.cl/noticia/minvu-presenta-nuevo-portal-de-oferta-inmobiliaria-destinado-a-familias-beneficiarias-del-subsidio-para-sectores-medios/)) |
| Plan Local de Déficit Cero (TECHO y CChC) | Más de 12 mil hectáreas de suelo disponible para vivienda (la nota dice 98 comunas en el título y 117 en el texto) | Pauta ([14](https://www.pauta.cl/ciudad/2025/06/24/plataforma-plan-localde-deficit-cero-identifica-mas-de-12-mil-hectareas-disponibles-para-vivienda-en-98-comunas-del-pais.html)), Emol ([15](https://www.emol.com/noticias/Economia/2026/05/06/1199201/quienes-no-pueden-acceder-vivienda.html)) |
| Vivienda usada con DS1 | El DS1 permite comprar vivienda nueva o usada; la usada exige tasación comercial e informe de habitabilidad si corresponde | ChileAtiende ([16](https://www.chileatiende.gob.cl/fichas/19094-ds-1-tramo-1-subsidio-habitacional-p)), guía Minvu ([17](https://www.minvu.gob.cl/wp-content/uploads/2019/05/Guia-DS1-compra-oficio.pdf)) |

## 5. Cómo generar oferta aplicable (propuesta para el pitch y la vista CChC)

1. **Conectar lo que ya existe.** Mostrarle a cada familia la oferta que calza con su subsidio
   (DS19, portal Minvu, Serviu) antes de que su certificado venza.
2. **Demanda revelada.** Cada búsqueda anónima («familia DS1 tramo 2 que trabaja en Santiago
   centro») marca dónde se busca y no hay oferta. Ese mapa no existe hoy.
3. **Cruce con suelo.** Comunas sin DS19 + suelo de Plan Local + incentivo DS19 a zonas
   centrales = dónde conviene presentar el próximo proyecto.
4. **Para el Estado.** Las brechas por comuna ayudan a orientar llamados DS19, cupos de
   la Res. 1.824 y el tramo 4.000.

Ejemplo para la lámina: «Desde 2023, 27 de las 52 comunas de la RM no tienen ningún proyecto
DS19 nuevo, entre ellas Santiago, Estación Central e Independencia. Nuestra herramienta le
muestra a la CChC dónde buscan las familias con subsidio y no encuentran nada.»
