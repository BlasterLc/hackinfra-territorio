"""Utilidades de los scripts de datos. Solo biblioteca estándar."""
import json, math, pathlib, urllib.parse, urllib.request

RAIZ = pathlib.Path(__file__).resolve().parents[2]
CACHE = RAIZ / 'data' / 'cache'
SALIDA = RAIZ / 'public' / 'data'

def pedir_json(url, params=None, cuerpo=None, cabeceras=None):
    if params:
        url += '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, data=json.dumps(cuerpo).encode() if cuerpo is not None else None,
                                 headers={'User-Agent': 'datos-publicos/1.0', **(cabeceras or {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        datos = r.read()
    if datos[:2] == b'\x1f\x8b':
        import gzip
        datos = gzip.decompress(datos)
    return json.loads(datos)

def guardar(nombre, valor):
    SALIDA.mkdir(parents=True, exist_ok=True)
    (SALIDA / nombre).write_text(json.dumps(valor, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

def metros(a, b):
    r = math.radians
    h = math.sin(r(b['lat'] - a['lat']) / 2) ** 2 + math.cos(r(a['lat'])) * math.cos(r(b['lat'])) * math.sin(r(b['lon'] - a['lon']) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))

def en_rm(p):
    return -34.3 <= p['lat'] <= -32.9 and -71.7 <= p['lon'] <= -69.8
