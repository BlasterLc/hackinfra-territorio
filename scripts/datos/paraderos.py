"""Paradero, Metro (Croma) y zonas de riesgo (Minvu) de cada proyecto. Todo queda en caché."""
import concurrent.futures, json, os
from comun import CACHE, RAIZ, SALIDA, pedir_json

CROMA = 'https://api.croma.run/cl/red-movilidad/stops-search/v1'
RIESGO = 'https://geoide.minvu.cl/server/rest/services/IPT/IPT_AREA_RIESGO/MapServer/{}/query'
llave = os.environ.get('CROMA_API_KEY') or next(
    (l.split('=', 1)[1].strip().strip('"\'') for l in (RAIZ / '.env').read_text().splitlines() if l.startswith('CROMA_API_KEY=')), '')

def parada(p, kind, radio):
    d = pedir_json(CROMA, cuerpo={'latitude': p['lat'], 'longitude': p['lon'], 'radius_m': radio, 'per_page': 1, 'kind': kind},
                   cabeceras={'Authorization': 'Bearer ' + llave, 'Content-Type': 'application/json'})
    s = d['data']['stops']
    return s[0] if s else None

def riesgo(p):
    cats = []
    for capa in (0, 2):
        d = pedir_json(RIESGO.format(capa), {'geometry': f"{p['lon']},{p['lat']}", 'geometryType': 'esriGeometryPoint', 'inSR': 4326,
                       'spatialRel': 'esriSpatialRelIntersects', 'outFields': 'CAT', 'returnGeometry': 'false', 'f': 'json'})
        cats += [(f['attributes']['CAT'] or '').strip() for f in d['features']]
    return list(dict.fromkeys(c for c in cats if c))

proyectos = json.loads((SALIDA / 'proyectos.json').read_text(encoding='utf-8'))
archivo = CACHE / 'entorno-proyectos.json'
cache = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}

def completar(pr):
    e = dict(cache.get(pr['id'], {}))
    p = pr['punto']
    def stop(kind, radio, forma):
        s = parada(p, kind, radio)
        return forma(s) if s else None
    consultas = {
        'paradero': lambda: stop('stop', 800, lambda s: {'nombre': s['name'], 'metros': round(s['distance_m']), 'recorridos': s['route_codes']}),
        'metro': lambda: stop('station', 3000, lambda s: {'nombre': s['name'], 'metros': round(s['distance_m'])}),
        'riesgo': lambda: riesgo(p),
    }
    if p['lon'] < -71.2:  # fuera de la cobertura de Red (Croma no acepta el punto)
        e.setdefault('paradero', None)
        e.setdefault('metro', None)
        consultas = {'riesgo': consultas['riesgo']}
    for clave, consultar in consultas.items():
        if clave not in e:
            try:
                e[clave] = consultar()
            except Exception as error:
                print('falló', pr['id'], clave, type(error).__name__, getattr(error, 'code', ''))
    return pr['id'], e

with concurrent.futures.ThreadPoolExecutor(4) as grupo:
    for pid, e in grupo.map(completar, proyectos):
        cache[pid] = e
archivo.write_text(json.dumps(cache, ensure_ascii=False), encoding='utf-8')
print('completos:', sum(len(v) == 3 for v in cache.values()), 'de', len(proyectos))
