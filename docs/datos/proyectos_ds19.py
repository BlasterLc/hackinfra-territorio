#!/usr/bin/env python3
"""Limpia la copia de la capa DS19 del Minvu y genera GeoJSON y CSV de proyectos.

Fuente: capa «Subsidios_DS19» del Minvu (geoide.minvu.cl, MapServer/0), consulta
CUT_REGION=13 AND (AGNO_DECLA>=2023 OR ULT_EST_OB IN ('Sin inicio', 'En ejecución',
'A espera de recepción total')). La copia cruda está en ds19-rm-proyectos-capa.csv.

Uso, desde la raíz del repo:

    python3 docs/datos/proyectos_ds19.py

Solo usa la biblioteca estándar. Escribe ds19-rm-proyectos.geojson y ds19-rm-proyectos.csv
en la misma carpeta de este script.
"""

import csv
import json
import math
import sys
import unicodedata
from pathlib import Path

# Las rutas se resuelven respecto de este archivo, así el script funciona desde cualquier carpeta.
CARPETA = Path(__file__).resolve().parent
ENTRADA = CARPETA / "ds19-rm-proyectos-capa.csv"
SALIDA_GEOJSON = CARPETA / "ds19-rm-proyectos.geojson"
SALIDA_CSV = CARPETA / "ds19-rm-proyectos.csv"

# Caja que contiene la Región Metropolitana (grados WGS84).
BBOX_RM = {"lon_min": -71.75, "lon_max": -69.75, "lat_min": -34.35, "lat_max": -32.90}

# Estados de la obra que significan que todavía no termina.
ESTADOS_EN_CURSO = {"Sin inicio", "En ejecución", "A espera de recepción total"}

# Dos puntos a esta distancia o menos se consideran el mismo lugar.
TOLERANCIA_METROS = 1.0

COLUMNAS_SALIDA = [
    "id", "nombre", "comuna", "cut_comuna", "agno_declaracion", "agno_inicio",
    "agno_termino", "llamado", "estado_obra", "tipo_vivienda", "n_viviendas",
    "desde_2023", "obra_en_curso", "posible_duplicado",
]


def entero(valor):
    """Convierte a int; una celda vacía (null en la capa) queda como None.

    Ojo: la capa usa 0 en agno_inicio y agno_termino cuando la obra no tiene fecha.
    Se deja tal cual para no alterar el dato de origen.
    """
    valor = valor.strip()
    return int(valor) if valor else None


def normalizar_texto(texto):
    """Texto para comparar: sin tildes, sin espacios sobrantes y en mayúsculas."""
    sin_tildes = "".join(
        c for c in unicodedata.normalize("NFD", texto) if unicodedata.category(c) != "Mn"
    )
    return " ".join(sin_tildes.split()).upper()


def distancia_metros(lon1, lat1, lon2, lat2):
    """Distancia sobre la esfera (haversine) entre dos puntos, en metros."""
    radio = 6371008.8
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = p2 - p1
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * radio * math.asin(math.sqrt(a))


def dentro_de_rm(fila):
    return (BBOX_RM["lon_min"] <= fila["lon"] <= BBOX_RM["lon_max"]
            and BBOX_RM["lat_min"] <= fila["lat"] <= BBOX_RM["lat_max"])


def leer_capa(ruta):
    """Lee la copia cruda y tipa cada columna."""
    filas = []
    with open(ruta, encoding="utf-8", newline="") as f:
        for crudo in csv.DictReader(f):
            filas.append({
                "objectid": int(crudo["objectid"]),
                "cod_proy": crudo["cod_proy"].strip(),
                # El nombre se limpia de espacios en los bordes (la capa trae algunos).
                "nom_proy": crudo["nom_proy"].strip(),
                "comuna": crudo["comuna"].strip(),
                "cut_comuna": entero(crudo["cut_comuna"]),
                "agno_declaracion": entero(crudo["agno_declaracion"]),
                "agno_inicio": entero(crudo["agno_inicio"]),
                "agno_termino": entero(crudo["agno_termino"]),
                "llamado": crudo["llamado"].strip(),
                "estado_obra": crudo["estado_obra"].strip(),
                "tipo_vivienda": crudo["tipo_vivienda"].strip(),
                "n_viviendas": entero(crudo["n_viviendas"]),
                "lon": float(crudo["lon"]),
                "lat": float(crudo["lat"]),
            })
    # Se ordena por objectid para que «quedarse con el menor» sea quedarse con el primero.
    filas.sort(key=lambda fila: fila["objectid"])
    return filas


def clave_proyecto(fila):
    """Nombre, comuna y número de viviendas: lo que define «el mismo proyecto» a simple vista."""
    return (normalizar_texto(fila["nom_proy"]), normalizar_texto(fila["comuna"]), fila["n_viviendas"])


def quitar_duplicados(filas):
    """Devuelve (filas que quedan, lista de eliminadas con su motivo)."""
    quedan, eliminadas = [], []
    primera_por_codigo = {}
    for fila in filas:
        # Regla 1: mismo cod_proy es el mismo proyecto; queda el objectid menor.
        codigo = fila["cod_proy"]
        if codigo and codigo in primera_por_codigo:
            eliminadas.append((fila, f"mismo cod_proy que objectid {primera_por_codigo[codigo]['objectid']}"))
            continue
        # Regla 2: mismo nombre, comuna y viviendas, en el mismo punto (1 m o menos).
        gemela = None
        for otra in quedan:
            if clave_proyecto(otra) == clave_proyecto(fila):
                d = distancia_metros(otra["lon"], otra["lat"], fila["lon"], fila["lat"])
                if d <= TOLERANCIA_METROS:
                    gemela = (otra, d)
                    break
        if gemela:
            otra, d = gemela
            eliminadas.append((fila, f"mismo nombre, comuna, viviendas y punto ({d:.2f} m) que objectid {otra['objectid']}"))
            continue
        if codigo:
            primera_por_codigo[codigo] = fila
        quedan.append(fila)
    return quedan, eliminadas


def marcar_posibles_duplicados(filas):
    """Marca las filas que comparten nombre, comuna y viviendas pero no se pudieron descartar.

    Llegan aquí solo si tienen distinto cod_proy y puntos a más de 1 m: pueden ser etapas
    distintas o un error de la capa, así que se conservan y se marcan para revisión.
    """
    grupos = {}
    for fila in filas:
        grupos.setdefault(clave_proyecto(fila), []).append(fila)
    posibles = []
    for grupo in grupos.values():
        es_grupo = len(grupo) > 1
        for fila in grupo:
            fila["posible_duplicado"] = es_grupo
        if es_grupo:
            posibles.append(grupo)
    return posibles


def agregar_indicadores(filas):
    for fila in filas:
        anio = fila["agno_declaracion"]
        fila["desde_2023"] = anio is not None and anio >= 2023
        fila["obra_en_curso"] = fila["estado_obra"] in ESTADOS_EN_CURSO
        fila["fuera_de_rm"] = not dentro_de_rm(fila)


def propiedades(fila):
    """Propiedades de salida, en el orden de COLUMNAS_SALIDA."""
    valores = {
        "id": fila["cod_proy"],
        "nombre": fila["nom_proy"],
        "comuna": fila["comuna"],
        "cut_comuna": fila["cut_comuna"],
        "agno_declaracion": fila["agno_declaracion"],
        "agno_inicio": fila["agno_inicio"],
        "agno_termino": fila["agno_termino"],
        "llamado": fila["llamado"],
        "estado_obra": fila["estado_obra"],
        "tipo_vivienda": fila["tipo_vivienda"],
        "n_viviendas": fila["n_viviendas"],
        "desde_2023": fila["desde_2023"],
        "obra_en_curso": fila["obra_en_curso"],
        "posible_duplicado": fila["posible_duplicado"],
    }
    return {col: valores[col] for col in COLUMNAS_SALIDA}


def escribir_geojson(filas, ruta):
    # Una entidad por línea: el archivo se lee bien y los cambios se ven claros en git.
    lineas = []
    for fila in filas:
        entidad = {
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [fila["lon"], fila["lat"]]},
            "properties": propiedades(fila),
        }
        lineas.append(json.dumps(entidad, ensure_ascii=False))
    with open(ruta, "w", encoding="utf-8") as f:
        f.write('{"type": "FeatureCollection", "features": [\n')
        f.write(",\n".join(lineas))
        f.write("\n]}\n")


def texto_csv(valor):
    if valor is None:
        return ""
    if isinstance(valor, bool):
        return "true" if valor else "false"
    return valor


def escribir_csv(filas, ruta):
    with open(ruta, "w", encoding="utf-8", newline="") as f:
        escritor = csv.writer(f, lineterminator="\n")
        escritor.writerow(COLUMNAS_SALIDA + ["lon", "lat"])
        for fila in filas:
            props = propiedades(fila)
            escritor.writerow([texto_csv(props[c]) for c in COLUMNAS_SALIDA]
                              + [repr(fila["lon"]), repr(fila["lat"])])


def main():
    if not ENTRADA.exists():
        sys.exit(f"No encuentro la copia de la capa: {ENTRADA}")

    filas = leer_capa(ENTRADA)
    leidas = len(filas)

    quedan, eliminadas = quitar_duplicados(filas)
    agregar_indicadores(quedan)
    posibles = marcar_posibles_duplicados(quedan)

    escribir_geojson(quedan, SALIDA_GEOJSON)
    escribir_csv(quedan, SALIDA_CSV)

    # Resumen en pantalla.
    print(f"Filas leídas de la capa: {leidas}")
    print(f"Duplicados eliminados: {len(eliminadas)}")
    for fila, motivo in eliminadas:
        print(f"  - objectid {fila['objectid']} ({fila['nom_proy']}, {fila['comuna']}): {motivo}")

    n_posibles = sum(len(g) for g in posibles)
    print(f"Posibles duplicados (se conservan, marcados): {n_posibles} filas en {len(posibles)} grupos")
    for grupo in posibles:
        detalle = ", ".join(f"objectid {f['objectid']} (cod {f['cod_proy']})" for f in grupo)
        print(f"  - {grupo[0]['nom_proy']}, {grupo[0]['comuna']}, {grupo[0]['n_viviendas']} viv.: {detalle}")

    viviendas = sum(f["n_viviendas"] or 0 for f in quedan)
    desde_2023 = [f for f in quedan if f["desde_2023"]]
    en_curso = [f for f in quedan if f["obra_en_curso"]]
    print(f"Proyectos que quedan: {len(quedan)} ({viviendas} viviendas)")
    print(f"  declarados desde 2023: {len(desde_2023)} ({sum(f['n_viviendas'] or 0 for f in desde_2023)} viviendas)")
    print(f"  con obra sin terminar: {len(en_curso)} ({sum(f['n_viviendas'] or 0 for f in en_curso)} viviendas)")

    fuera = [f for f in quedan if f["fuera_de_rm"]]
    print(f"Puntos fuera de la caja de la RM: {len(fuera)}")
    for fila in fuera:
        print(f"  - AVISO objectid {fila['objectid']} ({fila['nom_proy']}): lon {fila['lon']}, lat {fila['lat']}")

    print(f"Escrito: {SALIDA_GEOJSON.relative_to(CARPETA.parent.parent)}")
    print(f"Escrito: {SALIDA_CSV.relative_to(CARPETA.parent.parent)}")


if __name__ == "__main__":
    main()
