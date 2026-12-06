"""Fuente y fecha de consulta de cada dato. La fecha sale del archivo en caché."""
import datetime, json
from comun import CACHE, SALIDA, guardar

def fecha(nombre):
    return datetime.date.fromtimestamp((CACHE / nombre).stat().st_mtime).isoformat()

precios = json.loads((SALIDA / 'precios.json').read_text(encoding='utf-8'))
guardar('fuentes.json', {
    'proyectos': {'nombre': 'Minvu, proyectos DS19', 'consultado': fecha('ds19.json'),
        'url': 'https://geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS19/MapServer/0',
        'nota': 'Declarados desde 2023. Confirma disponibilidad con la inmobiliaria o el Serviu.'},
    'proyectosDs49': {'nombre': 'Minvu, proyectos DS49 (comités)', 'consultado': fecha('ds49.json'),
        'url': 'https://geoide.minvu.cl/server/rest/services/Subsidios/Subsidios_DS49/MapServer/0',
        'nota': 'Proyectos de comités ya conformados, no oferta abierta. No evaluamos requisitos DS49.'},
    'salud': {'nombre': 'Minsal, establecimientos de salud', 'consultado': fecha('salud.zip'),
        'url': 'https://www.minsal.cl/wp-content/uploads/2026/08/ESTABLECIMIENTOS_12062026_DES.zip',
        'nota': 'Distancia en línea recta.'},
    'colegios': {'nombre': 'Mineduc, directorio de establecimientos 2026', 'consultado': fecha('colegios.rar'),
        'url': 'https://datosabiertos.mineduc.cl/wp-content/uploads/2026/12/Directorio-EE-oficial-2026.rar',
        'nota': 'Enseñanza regular; distancia en línea recta.'},
    'transporte': {'nombre': 'Red Movilidad, vía Croma', 'consultado': fecha('entorno-proyectos.json'),
        'url': 'https://docs.usecroma.com', 'nota': 'Datos de Red al 2026-11-16.'},
    'recorridos': {'nombre': 'DTPM, recorridos y frecuencias programadas (GTFS)', 'consultado': fecha('gtfs.zip'),
        'url': 'https://www.dtpm.cl/descargas/gtfs/GTFS_20261114_v2.zip',
        'nota': 'Programación vigente del 14-11 al 31-12-2026; día laboral cerca de las 07:30.'},
    'riesgo': {'nombre': 'Minvu, áreas de riesgo de planes reguladores', 'consultado': fecha('entorno-proyectos.json'),
        'url': 'https://geoide.minvu.cl/server/rest/services/IPT/IPT_AREA_RIESGO/MapServer',
        'nota': 'Sin zona marcada no significa sin riesgo.'},
    'precios': {'nombre': 'Bencina en Línea y tarifas Red 2026', 'consultado': precios['fecha'], 'url': precios['fuentes'][0],
        'nota': 'Tarifas según prensa y notas del equipo (docs/traslados).'},
    'requisitos': {'nombre': 'Decreto 19 de Vivienda (Ley Chile)', 'consultado': '2026-12-05',
        'url': 'https://www.bcn.cl/leychile/navegar?idNorma=1092547', 'nota': 'Sin revisión legal.'},
})
print('fuentes escritas')
