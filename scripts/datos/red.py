"""Red de transporte para estimar viajes: GTFS de DTPM reducido a un día laboral a las 07:30.

Descarga previa: curl -o data/cache/gtfs.zip https://www.dtpm.cl/descargas/gtfs/GTFS_20261114_v2.zip
"""
import collections, csv, io, zipfile
from comun import CACHE, guardar

INI, FIN, HORA = 7 * 3600, 9 * 3600, 7 * 3600 + 30 * 60
SERVICIOS = ('L', 'LJ')  # laboral; Metro L1, L2, L4 y L5 solo vienen en LJ

z = zipfile.ZipFile(CACHE / 'gtfs.zip')

def tabla(nombre):
    return csv.DictReader(io.TextIOWrapper(z.open(nombre), 'utf-8-sig'))

def segundos(hora):
    h, m, s = map(int, hora.split(':'))
    return h * 3600 + m * 60 + s

rutas = {r['route_id']: r for r in tabla('routes.txt')}
viajes = {t['trip_id']: t for t in tabla('trips.txt') if t['service_id'] in SERVICIOS}
frecuencia, con_frecuencia = {}, set()
for f in tabla('frequencies.txt'):
    con_frecuencia.add(f['trip_id'])
    if f['trip_id'] in viajes and segundos(f['start_time']) <= HORA < segundos(f['end_time']):
        frecuencia[f['trip_id']] = int(f['headway_secs'])
tiempos = collections.defaultdict(list)
for r in tabla('stop_times.txt'):
    if r['trip_id'] in viajes:
        tiempos[r['trip_id']].append((int(r['stop_sequence']), r['stop_id'], segundos(r['arrival_time'])))

patrones, sueltos = {}, collections.defaultdict(list)
for viaje, v in tiempos.items():
    v.sort()
    clave = (viajes[viaje]['route_id'], tuple(s for _, s, _ in v))
    desde_inicio = [x[2] - v[0][2] for x in v]
    if viaje in frecuencia:
        if clave not in patrones or frecuencia[viaje] < patrones[clave][0]:
            patrones[clave] = (frecuencia[viaje], desde_inicio)
    elif viaje not in con_frecuencia and INI <= v[0][2] < FIN:
        sueltos[clave].append(desde_inicio)
for clave, lista in sueltos.items():
    patrones.setdefault(clave, ((FIN - INI) // len(lista), lista[0]))

lugares = {s['stop_id']: [round(float(s['stop_lat']), 5), round(float(s['stop_lon']), 5)] for s in tabla('stops.txt') if s['stop_lat']}
claves = sorted(patrones)
usados = sorted({s for _, secuencia in claves for s in secuencia})
indice = {s: n for n, s in enumerate(usados)}
metro = lambda ruta: 1 if rutas[ruta]['agency_id'] in ('M', 'MT') else 0
guardar('red.json', {
    's': [lugares[s] for s in usados],
    'p': [[ruta, metro(ruta), patrones[(ruta, sec)][0], [indice[s] for s in sec], patrones[(ruta, sec)][1]] for ruta, sec in claves],
})
print('paraderos', len(usados), '| servicios', len(claves))
