"""Recalcula las estimaciones de docs/datos. Uso: python3 docs/datos/calculos.py [valor_uf]

Todo lo que no es dato citado está marcado como SUPUESTO.
"""
import csv
import sys
from collections import defaultdict
from pathlib import Path

AQUI = Path(__file__).parent

UF = float(sys.argv[1]) if len(sys.argv) > 1 else 41474  # UF al 5-dic-2026 (uf-hoy.com)
DOLAR = 980  # dólar observado aprox., nov-2026

SIN_APLICAR = 44243  # subsidios DS1 y DS49 sin aplicar 2021-2026 (Cámara, sep-2026)
SUBSIDIO_SUPUESTO_UF = 400  # SUPUESTO: promedio por subsidio sin aplicar
ESCENARIOS_UF = {"bajo": 270, "central": SUBSIDIO_SUPUESTO_UF, "alto": 600}  # promedios DS1 tramo 3 y 1
ESCENARIOS_AYUDA = [0.05, 0.10]  # SUPUESTO: parte de los sin aplicar que logramos activar

HOGARES = 6_499_355  # Censo 2024
PROPIOS = 0.611  # Censo 2024
ARRIENDO_RM = 426_178  # promedio mensual RM (Inciti, Casen 2024)

PRECIO_M2 = {"Lampa": 41, "San Bernardo": 46, "Estación Central": 61}  # UF/m2, ene-jul 2026
TOPES_DS1 = {"tramo 1": 1100, "tramo 2": 1600, "tramo 3": 2200}

COMUNAS_RM = [
    "Santiago", "Cerrillos", "Cerro Navia", "Conchalí", "El Bosque", "Estación Central",
    "Huechuraba", "Independencia", "La Cisterna", "La Florida", "La Granja", "La Pintana",
    "La Reina", "Las Condes", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú",
    "Ñuñoa", "Pedro Aguirre Cerda", "Peñalolén", "Providencia", "Pudahuel", "Quilicura",
    "Quinta Normal", "Recoleta", "Renca", "San Joaquín", "San Miguel", "San Ramón",
    "Vitacura", "Puente Alto", "Pirque", "San José de Maipo", "Colina", "Lampa", "Tiltil",
    "San Bernardo", "Buin", "Calera de Tango", "Paine", "Melipilla", "Alhué", "Curacaví",
    "María Pinto", "San Pedro", "Talagante", "El Monte", "Isla de Maipo", "Padre Hurtado",
    "Peñaflor",
]


def mm(pesos):
    return f"${pesos / 1e9:,.0f} mil millones"


def main():
    print(f"UF usada: ${UF:,.0f}\n")

    print("Valor de los subsidios sin aplicar (estimación)")
    for nombre, prom in ESCENARIOS_UF.items():
        uf = SIN_APLICAR * prom
        print(f"  {nombre:8} {prom} UF -> {uf / 1e6:.1f} M UF = {mm(uf * UF)} (~US${uf * UF / DOLAR / 1e6:,.0f} M)")

    print("\nSi la herramienta ayuda a aplicar una parte (estimación)")
    for p in ESCENARIOS_AYUDA:
        fam = SIN_APLICAR * p
        print(f"  {p:.0%}: {fam:,.0f} familias -> {mm(fam * SUBSIDIO_SUPUESTO_UF * UF)}")

    print("\nHogares (cálculo)")
    print(f"  sin casa propia: {HOGARES * (1 - PROPIOS):,.0f}")
    print(f"  arriendo RM al año: ${ARRIENDO_RM * 12:,.0f}")

    print("\nm2 de departamento nuevo por tope DS1 (cálculo)")
    for tramo, tope in TOPES_DS1.items():
        fila = ", ".join(f"{c} {tope / p:.0f} m2" for c, p in PRECIO_M2.items())
        print(f"  {tramo} ({tope} UF): {fila}")

    print("\nOferta DS19 RM declarada desde 2023 (cálculo sobre ds19-rm-desde-2023.csv)")
    with open(AQUI / "ds19-rm-desde-2023.csv", encoding="utf-8") as f:
        filas = list(csv.DictReader(f))
    por_comuna = defaultdict(int)
    for r in filas:
        por_comuna[r["comuna"]] += int(r["n_viviendas"])
    total = sum(por_comuna.values())
    sin_inicio = sum(int(r["n_viviendas"]) for r in filas if r["estado_obra"] == "Sin inicio")
    sin_oferta = [c for c in COMUNAS_RM if c not in por_comuna]
    top5 = sorted(por_comuna.values(), reverse=True)[:5]
    print(f"  proyectos: {len(filas)}; viviendas: {total:,}")
    print(f"  viviendas sin inicio: {sin_inicio / total:.1%}")
    print(f"  comunas sin proyecto: {len(sin_oferta)} de {len(COMUNAS_RM)}")
    print(f"  5 comunas con más viviendas: {sum(top5) / total:.1%}")


if __name__ == "__main__":
    main()
