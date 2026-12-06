# Parámetros para estimar tiempos de traslado

Para «un día en tu nueva vida»: cuánto tarda cada integrante de la familia en llegar a su destino
desde su casa de hoy y desde cada proyecto. Los valores están en
[parametros-traslado.json](parametros-traslado.json); cada uno lleva su tipo:

- **dato:** una fuente lo publica tal cual;
- **calculo_nuestro:** lo derivamos de fuentes;
- **supuesto:** no hay fuente directa.

**Ningún valor fue medido en Santiago por nosotros, y la app debe decir que son estimaciones.**

| Nota de respaldo | Tema |
|---|---|
| [caminata-por-edad.md](caminata-por-edad.md) | Velocidad al caminar por edad, coche y niño de la mano, estándares chilenos y distancias a paraderos |
| [factor-de-calle.md](factor-de-calle.md) | Cuánto más larga es la calle que la línea recta, por modo y distancia |
| [velocidades-frecuencias-tarifas.md](velocidades-frecuencias-tarifas.md) | Límites legales, velocidades de bus, Metro y auto, frecuencias y tarifas 2026 |

## Cómo se combinan

```
tiempo a pie  = distancia_recta × factor_calle / velocidad_de_la_edad
transporte    = caminata + espera + tramo en vehículo + (transbordos) + caminata
```

En transporte público se suman los tramos y no se usa un factor puerta a puerta. Ejemplo (cálculo
nuestro): 1.000 m en línea recta, caminando, son 1.300 m por calle; un adulto de 35 años (1,40 m/s)
tarda 15,5 min y un adulto mayor frágil (0,75 m/s), 29 min.

## Lo que más pesa

- **El bus fija el tiempo en la periferia:** 15 a 16 km/h en punta de mañana en 2025, contra 23 km/h
  en 2012. Un tramo de 10 km demora unos 39 min dentro del bus y unos 18 min en Metro, antes de
  sumar espera y caminata.
- **Los valores por edad son una propuesta nuestra:** ninguna fuente chilena publica una tabla por
  edad. Lo oficial es 1,1 m/s para la población general y 0,9 m/s para niños, mayores y personas
  con movilidad reducida. La tabla trae un escenario base (la literatura) y uno prudente (esa norma).
- **El factor de calle (1,3) es una síntesis,** coherente con lo usado antes en Santiago (1,2 a 1,35)
  pero que viene de estudios de otros países.

## Falta

- Factor de calle medido en Santiago: calcularlo con OSMnx sobre unos 1.000 pares origen-destino
  desde un equipo con internet.
- Velocidad del bus de noche y del auto en valle y de noche; penalidad por transbordo en Santiago.
- Intervalos de bus calculados con el GTFS completo en los paraderos cercanos a cada proyecto; la
  muestra de las notas es de 3 recorridos y una línea de Metro.
- Efecto de la pendiente en comunas de piedemonte y tiempos de espera en cruces.
- La velocidad del bus viene de prensa que cita al MTT; conviene el informe de gestión de DTPM.
- Las tarifas pueden subir en 2027: no hay decisión al 17-nov-2026.
