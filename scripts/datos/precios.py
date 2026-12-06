"""Mediana de la gasolina 93 en la RM (Bencina en Línea) y tarifas Red 2026 (docs/traslados)."""
import datetime, json, statistics
from comun import CACHE, en_rm, guardar, pedir_json

URL = 'https://api.bencinaenlinea.cl/api/busqueda_estacion_filtro'
crudo = CACHE / 'bencina.json'
if not crudo.exists():
    crudo.write_text(json.dumps(pedir_json(URL)), encoding='utf-8')
respuesta = json.loads(crudo.read_text(encoding='utf-8'))
estaciones = respuesta['data'] if isinstance(respuesta, dict) else respuesta
precios = []
for e in estaciones:
    try:
        punto = {'lat': float(e['latitud']), 'lon': float(e['longitud'])}
    except (TypeError, ValueError, KeyError):
        continue
    if not en_rm(punto):
        continue
    for c in e.get('combustibles') or []:
        if str(c.get('nombre_corto') or c.get('nombre') or '').strip() in ('93', 'Gasolina 93'):
            try:
                p = float(c['precio'])
            except (TypeError, ValueError):
                continue
            if 500 < p < 3000:
                precios.append(p)
bencina = round(statistics.median(precios)) if precios else None
tarifas = json.load(open('docs/traslados/parametros-traslado.json', encoding='utf-8'))['tarifas_clp_2026']
guardar('precios.json', {
    'bencinaClpL': bencina, 'tarifaClp': tarifas['bus_adulto'], 'tarifaEstudianteClp': tarifas['estudiante_media_y_superior'],
    'fecha': datetime.date.today().isoformat(),
    'fuentes': [URL, 'https://www.encancha.cl/enlahora/movilidad/2026/02/20/confirman-alza-de-25-en-el-transporte-publico-de-santiago-estas-seran-las-nuevas-tarifas-a-contar-de-este-domingo/',
                'docs/traslados/velocidades-frecuencias-tarifas.md'],
})
print('gasolina 93:', bencina, 'de', len(precios), 'estaciones')
