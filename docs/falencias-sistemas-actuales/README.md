# Falencias de sistemas actuales

Qué hacen hoy las herramientas que una familia con subsidio podría usar, qué les falta y qué de
eso aplica a «¿Dónde puedo vivir?». Revisado el 5-dic-2026.

## Archivos

| Archivo | Contenido |
|---|---|
| [minvu-conecta.md](minvu-conecta.md) | 15 falencias de Minvu Conecta con página y distancia de Chroma |
| [Falencias_MINVU_Conecta_Chroma.pdf](Falencias_MINVU_Conecta_Chroma.pdf) | Análisis original del equipo, con los fragmentos textuales |
| [bancoestado.md](bancoestado.md) | 13 falencias del buscador de proyectos con subsidio y de Casaverso |
| [aristas-para-nuestro-modelo.md](aristas-para-nuestro-modelo.md) | Cada falencia convertida en decisión para el producto o el pitch |

## Comparación rápida

| | Minvu Conecta | Buscador BancoEstado | Casaverso (BancoEstado) | ¿Dónde puedo vivir? |
|---|---|---|---|---|
| Parte desde | Una encuesta de registro | Filtros de proyectos | Propiedades y crédito | La vida de la familia |
| Muestra proyectos | No (vínculo oferta-demanda pendiente) | Sí, con mapa y precio en UF | Sí, ~100 nuevos de 8 inmobiliarias | Sí, DS19 de la capa oficial (RM) |
| Subsidios habitacionales | Orienta el programa | Filtra por tipo de subsidio | Solo FOGAES; el resto anunciado para 2026 | Requisitos DS19 con fuente |
| Entorno (transporte, salud, colegios, riesgo) | No | No aparece en lo publicado | No aparece en lo publicado | Sí |
| Costo de vivir ahí | No | No | Simula el crédito | Movilidad y vivienda al mes |
| Requiere cuenta | ClaveÚnica | Cuenta para cotizar | Preaprobación para clientes | No |
| Cita fuentes | No | No | No | Sí |
| Incentivo | Gestionar la demanda | Vender y financiar | Colocar créditos | Ayudar a decidir |

Las celdas «no aparece en lo publicado» son ausencias: confirmarlas a mano antes de decirlas en el pitch.

## Método

- **Minvu Conecta:** el equipo indexó el cuadernillo oficial del Minvu en Chroma (121 fragmentos) y
  recuperó un fragmento por falencia con búsqueda híbrida (script `chroma_falencias.py`, aún no está
  en el repo).
- **BancoEstado:** no hay documento oficial que indexar; la evidencia es prensa y páginas del Minvu,
  con nivel «fuente» o «ausencia» en cada falencia.

Cifras de contexto (subsidios sin aplicar, oferta DS19 por comuna) en [../datos](../datos/README.md).
