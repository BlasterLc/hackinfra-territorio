"""Ranking de presión por vivienda de las 52 comunas de la RM, para elegir comunas piloto.

Une la tabla de déficit del Censo 2024 (09-subsidios-deficit-rsh-croma.md, tabla D) con comunas-rm.csv
(DS19, DS49 y campamentos, capas del Minvu). Solo biblioteca estándar.
Uso: python3 -I docs/datos/comunas_piloto.py  (desde la raíz del repo)
"""
import csv
import re
from pathlib import Path

D = Path(__file__).parent
UMBRAL_PCT = 15.0  # déficit sobre hogares de la comuna


def deficit():
    out = {}
    patron = re.compile(r'\| ([^|]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d,]+)% \|')
    for linea in (D / '09-subsidios-deficit-rsh-croma.md').read_text(encoding='utf-8').splitlines():
        m = patron.match(linea)
        if m and m.group(1).strip() != 'Total RM':
            n = lambda i: int(m.group(i).replace('.', ''))
            out[m.group(1).strip()] = dict(irrecuperables=n(2), allegados=n(3), nucleos_hacinados=n(4), hacinadas=n(5),
                                           deficit=n(6), hogares=n(7), pct_deficit=float(m.group(8).replace(',', '.')))
    return out


def main():
    d = deficit()
    filas = []
    for r in csv.DictReader(open(D / 'comunas-rm.csv', encoding='utf-8')):
        x = d[r['comuna']]
        oferta = int(r['ds19_viviendas']) + int(r['ds49_viviendas'])
        filas.append(dict(comuna=r['comuna'], **x, hogares_campamentos=int(r['hogares_en_campamentos'] or 0),
                          ds19_viviendas=int(r['ds19_viviendas']), ds49_viviendas=int(r['ds49_viviendas']),
                          oferta_subsidiada_nueva=oferta,
                          oferta_cada_100_del_deficit=round(100 * oferta / x['deficit'], 1),
                          presion_alta=x['pct_deficit'] >= UMBRAL_PCT))
    filas.sort(key=lambda f: (-f['pct_deficit'], -f['deficit']))
    campos = list(filas[0])
    with open(D / 'comunas-piloto.csv', 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, campos)
        w.writeheader()
        w.writerows(filas)
    tot = dict(deficit=sum(f['deficit'] for f in filas), hogares=sum(f['hogares'] for f in filas),
               oferta=sum(f['oferta_subsidiada_nueva'] for f in filas))
    print('RM', tot, round(100 * tot['deficit'] / tot['hogares'], 1), '% de déficit;', round(100 * tot['oferta'] / tot['deficit'], 1), 'viviendas nuevas cada 100 del déficit')
    for f in filas[:10]:
        print(f"{f['comuna']:<18}{f['pct_deficit']:>5}% {f['deficit']:>7} def. {f['allegados']+f['nucleos_hacinados']:>6} alleg+núc. {f['hogares_campamentos']:>5} camp. {f['oferta_subsidiada_nueva']:>5} oferta {f['oferta_cada_100_del_deficit']:>5}/100")


if __name__ == '__main__':
    main()
