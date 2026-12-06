# Comunas de la RM: oferta subsidiada y campamentos

Recopilación por comuna en [comunas-rm.csv](comunas-rm.csv), generada por `calculos.py` a partir
de tres capas públicas del visor del Minvu (geoide.minvu.cl), consultadas el 5-dic-2026:

| Archivo base | Capa | Qué trae |
|---|---|---|
| [ds19-rm-desde-2023.csv](ds19-rm-desde-2023.csv) | `Subsidios/Subsidios_DS19` | Proyectos DS19 declarados desde 2023 |
| [ds49-rm-desde-2023.csv](ds49-rm-desde-2023.csv) | `Subsidios/Subsidios_DS49` | Proyectos DS49 (Fondo Solidario, de comités) declarados desde 2023 |
| [campamentos-rm-2026.csv](campamentos-rm-2026.csv) | `Catastros/Catastros_campamentos`, capa «Catastro 2026» | Campamentos y hogares (campo `HOGARESCAT`) |

## Lo que muestra (cálculo)

| Cifra | Valor |
|---|---|
| Proyectos DS19 en la RM desde 2023 | 82, con 18.320 viviendas |
| Proyectos DS49 en la RM desde 2023 | 108, con 20.316 viviendas |
| Comunas sin ningún proyecto DS19 nuevo | 27 de 52 |
| Comunas sin DS19 **ni** DS49 nuevos | **12 de 52**: Santiago, Cerro Navia, Huechuraba, Ñuñoa, Providencia, Vitacura, San José de Maipo, Alhué, Curacaví, María Pinto, San Pedro, Talagante |
| Campamentos en la RM (catastro Minvu 2026) | **197, con 16.799 hogares** |
| Comunas con más hogares en campamentos | Lampa 2.886, Colina 2.004, Cerrillos 2.002, Puente Alto 2.000 |
| Comunas **con campamentos y sin oferta subsidiada nueva** | **6**: Cerro Navia (845 hogares), Huechuraba, San José de Maipo, Curacaví, San Pedro, Talagante; 1.746 hogares en total |
| Viviendas DS49 «sin información» de avance | 7.417 (51 proyectos) |
| Viviendas DS49 que «avanzan con dificultades» | 1.802 (5 proyectos) |

Cómo decirlo: «En Cerro Navia hay 845 hogares en campamentos y ningún proyecto DS19 ni DS49
nuevo desde 2023», no «no hay vivienda». Los DS49 son de comités; no se compran como un DS19.

## Contexto regional (dato)

- Los 44.243 subsidios sin aplicar se concentran sobre todo en la RM, seguida por Valparaíso y
  Biobío, según la presentación del Minvu a la Cámara
  ([Cámara, 15-sep-2026](https://www.camara.cl/cms/?p=99441)). No hay desglose por comuna.
- La RM concentra el 48,5% del déficit cuantitativo (238.878)
  ([La Tercera](https://www.latercera.com/nacional/noticia/censo-2024-deficit-habitacional-disminuye-y-alcanza-las-491804-viviendas/)).

## Pendiente para completar la tabla

| Dato | Dónde está | Por qué falta |
|---|---|---|
| Déficit habitacional por comuna (Censo 2024) | Minvu, «Déficit Habitacional Cuantitativo CENSO 2024. Resultados comunales y comparación con 2017 y 2002», citado por [LyD](https://lyd.org/wp-content/uploads/2026/04/TP-1733-CENSO-y-OGUC.pdf) | No encontramos el enlace público |
| Subsidios otorgados por programa | [Excel Minvu, 1990 a oct-2026](https://www.minvu.gob.cl/wp-content/uploads/2019/07/SU-Otorgados-1990-a-Octubre-2026.xlsx) | Nuestras herramientas no leen el Excel; descargarlo a mano y ver si trae comuna |
| Subsidios pagados | Excel Minvu, 1990 a dic-2025, en [minvu.gob.cl/subsidios](https://www.minvu.gob.cl/subsidios/) | Igual. Otorgados menos pagados, por comuna, daría una estimación local de subsidios sin aplicar |

## Cuidados

- Las tres listas se transcribieron desde consultas a las capas; regenerarlas con un script antes
  del pitch. DS19 se verificó contra el servidor, con código y nombre de cada proyecto: sin duplicados. Los pares de filas idénticas del DS49 (4) siguen sin revisar; probablemente son proyectos distintos.
- `HOGARESCAT` se interpreta como hogares catastrados por el nombre del campo; 10 campamentos
  vienen con 0.
- El catastro Minvu (16.799 hogares en la RM) y el de TECHO (120.584 familias en el país) usan
  métodos distintos: no mezclarlos.
