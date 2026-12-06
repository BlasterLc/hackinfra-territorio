"""Colegios en funcionamiento de la RM. No se guardan MRUN ni RUT del sostenedor."""
import csv
from comun import CACHE, en_rm, guardar

datos = (CACHE / 'colegios.csv').read_bytes()
try:
    texto = datos.decode('utf-8-sig')
except UnicodeDecodeError:
    texto = datos.decode('latin-1')
# Enseñanza básica y media de niños y jóvenes (sin especial, adultos ni solo parvularia).
REGULAR = {'110', '310', '410', '510', '610', '710', '810', '910'}
lista = []
for f in csv.DictReader(texto.splitlines(), delimiter=';'):
    if f['COD_REG_RBD'].strip() != '13' or f['ESTADO_ESTAB'].strip() != '1':
        continue
    try:
        punto = {'lat': round(float(f['LATITUD'].strip().replace(',', '.')), 6),
                 'lon': round(float(f['LONGITUD'].strip().replace(',', '.')), 6)}
    except ValueError:
        continue
    pago = f['PAGO_MENSUAL'].strip()
    gratuito = True if pago == 'GRATUITO' else None if pago in ('', 'SIN INFORMACION') else False
    if en_rm(punto):
        regular = any(f.get(f'ENS_{i:02d}', '').strip() in REGULAR for i in range(1, 12))
        lista.append({'nombre': f['NOM_RBD'].strip().replace('B-SICA', 'BÁSICA'), 'pago': pago or 'SIN INFORMACION',
                      'gratuito': gratuito, 'regular': regular, 'punto': punto})
guardar('colegios.json', lista)
print(len(lista), 'colegios;', sum(x['gratuito'] is True for x in lista), 'gratuitos;', sum(x['regular'] for x in lista), 'de enseñanza regular')
