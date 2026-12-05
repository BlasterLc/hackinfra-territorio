# Serviu y Minvu: dónde se atasca el sistema y cómo lo descongestionamos

El Serviu paga los subsidios, maneja proyectos y terrenos, asigna cupos y atiende en sus
oficinas. El Minvu define los programas y opera Minvu Conecta. Ambos son fuente de datos y
usuarios de nuestra herramienta.

Ojo (del diseño): un organizador comentó que el Serviu había pedido un track propio. Es su
opinión: **no decir que el Serviu nos apoya ni que nos pidió algo.**

## La congestión en cifras

| Cifra | Tipo | Fuente |
|---|---|---|
| **Más de 1,7 millones** de requerimientos de vivienda (demanda habitacional actual) | Dato (Minvu ante la Cámara) | [Cámara, 15-sep-2026](https://www.camara.cl/cms/?p=99441) |
| Déficit cualitativo: **más de 900 mil** viviendas | Dato (misma presentación) | [Cámara](https://www.camara.cl/cms/?p=99441) |
| **44.243** subsidios DS1 y DS49 sin aplicar (2021-2026) | Dato | [Cámara](https://www.camara.cl/cms/?p=99441) |
| **54.342** subsidios de mejoramiento (DS27) pendientes de ejecución; 40.804 en desarrollo y 10.279 terminados | Dato | [Cámara](https://www.camara.cl/cms/?p=99441) |
| **Casi 100 mil** subsidios otorgados sin ejecutar (44.243 + 54.342) | Suma nuestra de dos cifras de la misma presentación | — |
| Con un financiamiento parecido al de 2017, los subsidios alcanzan para **poco más de la mitad** en 2026 | Dato | [Cámara](https://www.camara.cl/cms/?p=99441) |
| **68.032** viviendas con subsidio asignado y obras por iniciar (feb-2026) | Dato | [Minvu, cierre PEH](https://www.minvu.gob.cl/wp-content/uploads/2026/03/Presentacion-final-PEH_Cierre-febrero-2026.pdf) |
| El pago de subsidios Minvu puede tardar **más de 8 años** | Dato (análisis LyD) | [LyD, nov-2025](https://lyd.org/wp-content/uploads/2025/11/TP-1713-COMPROMISOS-MINVU.pdf) |
| Más de 680 familias esperando el pago, con el Serviu Metropolitano con la mitad del presupuesto sin ejecutar (sep-2025) | Dato | [CIPER](https://www.ciperchile.cl/2025/09/01/mas-de-680-familias-esperan-el-pago-de-subsidios-serviu-metropolitano-acumula-retrasos-pese-a-tener-la-mitad-del-presupuesto-sin-ejecutar/) |
| Serviu RM reporta 797 casos de subsidios sin fondos | Dato | [24 Horas, Informe Especial](https://www.24horas.cl/informe-especial/reportajes/crisis-minvu-subsidios-constructoras) |
| Minvu Conecta: 2,5 millones de registros; 20 de 52 municipios de la RM con acceso | Dato | [Minvu](https://www.minvu.gob.cl/wp-content/uploads/2026/01/6_-Nuevo-Minvu-Conecta.pdf) |
| 150 funcionarios Minvu voluntarios para orientar una entrega de subsidios DS1 | Dato | [Minvu](https://www.minvu.gob.cl/noticia/ministro-ivan-poduje-encabeza-la-entrega-de-mas-de-dos-mil-subsidios-para-sectores-medios-en-la-region-metropolitana/) |
| Meta 2026-2030: **400 mil** viviendas entre nuevas y mejoramientos | Dato | [Cámara](https://www.camara.cl/cms/?p=99441) |

## Recursos que tiene el Serviu

| Recurso | ¿Público? | Fuente |
|---|---|---|
| Proyectos DS19, DS49, DS10 y DS27 georreferenciados | Sí (visor Minvu) | carpeta `Subsidios` de geoide.minvu.cl |
| Reglas para asignar viviendas de sus proyectos (Ejecución Directa, Fondo Solidario, DS19, Arriendo a Precio Justo) con base exclusiva en Minvu Conecta | Sí | [Res. Ex. 1.824](https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/10/44320/01/2737885.pdf) |
| Llamados de inscripción para cupos de familias vulnerables en proyectos DS19 (Serviu Metropolitano) | Sí, por resolución | [Res. 1091-2026](https://serviumetropolitana.minvu.gob.cl/wp-content/uploads/2026/08/RES.-1091-2026_DS.19_ESTABLECE-NOMINA-DE-FAMILIAS-SELECCIONADAS-LLAMADO-DE-FAMILIAS-VULN.pdf) |
| Hasta 30% de las viviendas de cada proyecto pueden pasar a su patrimonio (comodato, transferencia o arriendo) | Sí (proyecto de presupuesto 2026) | [Dipres](https://www.dipres.gob.cl/597/articles-387301_doc_pdf.pdf) |
| Terrenos: Eriazo Cero busca recuperar unos 1.200 terrenos fiscales; el Serviu los recibe, subdivide y entrega | Plan público; inventario no (la capa `Suelo` pide credenciales) | [The Clinic](https://www.theclinic.cl/2026/06/02/plan-eriazo-cero-busca-recuperar-1-200-terrenos-fiscales-abandonados-en-que-consiste-el-programa-del-minvu-que-ya-avanza-en-vina-cerro-navia-y-puente-alto/), [CNN Chile](https://www.cnnchile.com/pais/es-primera-vez-que-veo-un-discurso-donde-se-plantea-una-modernizacion-del-estado-ivan-poduje-destaca-cuenta-publica/) |
| Operación Sitio 2.0: más de 10 millones de m² de Bienes Nacionales para vivienda | Plan público | [Serviu Ñuble, cuenta pública 2026](https://serviunuble.minvu.gob.cl/wp-content/uploads/2026/07/Informe-CP-2026.pdf) |
| Estadísticas de subsidios otorgados y pagados | Sí, en Excel | [Minvu](https://www.minvu.gob.cl/wp-content/uploads/2019/07/SU-Otorgados-1990-a-Octubre-2026.xlsx) |

## Cómo los descongestiona nuestra herramienta

| Cuello de botella | Qué hacemos | Cómo se mide |
|---|---|---|
| Familias que preguntan lo mismo en el Serviu y el municipio | Llegan con la **ficha para el Serviu**: requisitos declarados, qué falta con su fuente, proyectos de interés | Consultas resueltas sin atención presencial; minutos por caso |
| Postulaciones al programa equivocado (Minvu Conecta lo reconoce) | Requisitos con fuente y aviso cuando un tramo exige crédito | Postulaciones completas a la primera |
| Subsidios sin aplicar y cupos sin llenar | Aviso de prioridad (Res. 1.824) y de llamados de inscripción vigentes | Tasa de aplicación; cupos llenados |
| Certificados que vencen | Alerta de vencimiento (si sobra tiempo) | Subsidios aplicados antes de vencer |
| Terrenos sin priorizar | El mismo motor evalúa un terreno como si fuera un proyecto: traslados, salud, colegios, riesgo | Terrenos evaluados (visión, en el pitch) |
| El Estado mide demanda, no necesidad | Demanda revelada y anónima por comuna, cruzada con [comunas-rm.csv](comunas-rm.csv) | Brechas por comuna (visión) |
