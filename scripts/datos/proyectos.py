"""Proyectos DS19 de la RM declarados desde 2023, con salud y colegios cercanos (línea recta)."""
import json
from comun import CACHE, SALIDA, guardar, metros, pedir_json

URL = 'https://geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS19/MapServer/0/query'
crudo = CACHE / 'ds19.json'
if not crudo.exists():
    CACHE.mkdir(parents=True, exist_ok=True)
    crudo.write_text(json.dumps(pedir_json(URL, {'where': "REGION LIKE '%Metropolitana%' AND AGNO_DECLA>=2023", 'f': 'json',
        'outFields': 'COD_PROY,NOM_PROY,COMUNA,AGNO_DECLA,ULT_EST_OB,N_VIV,TIP_VIV', 'outSR': 4326})), encoding='utf-8')
salud = json.loads((SALIDA / 'salud.json').read_text(encoding='utf-8'))
colegios = json.loads((SALIDA / 'colegios.json').read_text(encoding='utf-8'))
cache_entorno = CACHE / 'entorno-proyectos.json'
extra = json.loads(cache_entorno.read_text(encoding='utf-8')) if cache_entorno.exists() else {}

def titulo(s):
    menores = {'de', 'del', 'la', 'las', 'los', 'y', 'el'}
    romanos = {'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'ix', 'x'}
    p = s.strip().lower().split()
    return ' '.join(w.upper() if w in romanos else w if i and w in menores else w.capitalize() for i, w in enumerate(p))

def entorno(punto, pid):
    cerca = lambda lista: sorted(({**x, 'metros': round(metros(punto, x['punto']))} for x in lista), key=lambda x: x['metros'])
    s, c = cerca(salud), cerca([x for x in colegios if x['regular']])
    a1km = [x for x in c if x['metros'] <= 1000]
    elegido = next((x for x in c if x['gratuito']), c[0] if c else None)
    return {
        'salud': {k: s[0][k] for k in ('nombre', 'tipo', 'publico', 'metros')} if s else None,
        'colegios1km': {'total': len(a1km), 'gratuitos': sum(x['gratuito'] is True for x in a1km)} if c else None,
        'colegioCercano': {k: elegido[k] for k in ('nombre', 'pago', 'punto', 'metros')} if elegido else None,
        'paradero': None, 'metro': None, 'riesgo': None, **extra.get(pid, {}),
        # La clave está en la caché solo si la consulta respondió: ausente de la caché no marca nada.
        'fueraDeRed': 'paradero' in extra.get(pid, {}) and extra[pid]['paradero'] is None and extra[pid].get('metro') is None,
    }

lista = []
for f in json.loads(crudo.read_text(encoding='utf-8'))['features']:
    a, g = f['attributes'], f['geometry']
    pid, punto = str(a['COD_PROY']), {'lat': round(g['y'], 6), 'lon': round(g['x'], 6)}
    tipo = (a['TIP_VIV'] or 'sin dato').strip()
    lista.append({'id': pid, 'nombre': titulo(a['NOM_PROY']), 'comuna': a['COMUNA'].strip(), 'punto': punto,
                  'anio': a['AGNO_DECLA'], 'estadoObra': (a['ULT_EST_OB'] or 'sin dato').strip(), 'viviendas': a['N_VIV'],
                  'tipoVivienda': 'Casas' if tipo == 'Casa' else tipo, 'entorno': entorno(punto, pid)})
lista.sort(key=lambda p: (p['comuna'], p['nombre']))
guardar('proyectos.json', lista)
print(len(lista), 'proyectos;', sum(p['viviendas'] for p in lista), 'viviendas')
