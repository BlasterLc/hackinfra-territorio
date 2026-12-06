"""Establecimientos de salud de la RM desde el registro del Minsal (DBF dentro de un ZIP)."""
import struct, urllib.request, zipfile
from comun import CACHE, en_rm, guardar

URL = 'https://www.minsal.cl/wp-content/uploads/2026/08/ESTABLECIMIENTOS_12062026_DES.zip'
TIPOS = ('(CESFAM)', '(CECOSF)', '(SAPU)', '(SAR)', '(PSR)')

def leer_dbf(datos):
    num, largo_cab, largo_fila = struct.unpack('<IHH', datos[4:12])
    campos, i = [], 32
    while datos[i] != 0x0D:
        campos.append((datos[i:i + 11].split(b'\0')[0].decode(), datos[i + 16]))
        i += 32
    for k in range(num):
        fila, o, f = datos[largo_cab + k * largo_fila:largo_cab + (k + 1) * largo_fila], 1, {}
        for nombre, largo in campos:
            f[nombre] = fila[o:o + largo].decode('utf-8', 'replace').strip()
            o += largo
        yield f

archivo = CACHE / 'salud.zip'
if not archivo.exists():
    CACHE.mkdir(parents=True, exist_ok=True)
    urllib.request.urlretrieve(URL, archivo)
z = zipfile.ZipFile(archivo)
dbf = z.read(next(n for n in z.namelist() if n.lower().endswith('.dbf')))
lista = []
for f in leer_dbf(dbf):
    tipo = f['TIPO']
    if 'Metropolitana' not in f['NOM_REGION'] or not f['ESTADO'].startswith('Vigente'):
        continue
    if not (tipo == 'Hospital' or any(t in tipo for t in TIPOS)):
        continue
    try:
        punto = {'lat': round(float(f['LATITUD']), 6), 'lon': round(float(f['LONGITUD']), 6)}
    except ValueError:
        continue
    if en_rm(punto):
        lista.append({'nombre': f['NOMBRE'], 'tipo': tipo, 'publico': f['PRESTADOR'] == 'Público', 'punto': punto})
guardar('salud.json', lista)
print(len(lista), 'establecimientos;', sum(x['publico'] for x in lista), 'públicos')
