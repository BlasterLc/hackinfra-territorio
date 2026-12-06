# hackinfra-territorio

Proyecto para Hack Infra Futuro (5-6 dic 2026).

**Track:** Sociedad, Ciudades y Territorio

> La información con que se planifican las ciudades está dispersa y es ilegible.
> Construye software que la ordene y la haga entendible.

## Estado

Idea elegida: **¿Dónde puedo vivir?** **Entrega: domingo 13:00.**

**Sitio:** <https://donde-puedo-vivir.donde-puedo-vivir.workers.dev>

- **[Plan de trabajo por computador](docs/superpowers/plans/2026-12-05-donde-puedo-vivir.md)**
- [Diagrama del flujo](docs/diagramas/flujo-app.html) (descargar y abrir en el navegador)
- [Cómo conectar las pantallas con el backend](docs/conectar-vista.md)
- **[Diseño de la idea: ¿Dónde puedo vivir?](docs/superpowers/specs/2026-12-05-donde-puedo-vivir-design.md)** (aprobado)
- [Pitch: guion, cifras clave y preguntas difíciles](docs/pitch.md)
- [Datos y cifras con fuente](docs/datos/README.md): subsidios sin aplicar, plata comprometida, congestión municipal, Minvu Conecta y oferta aplicable
- [Falencias de sistemas actuales](docs/falencias-sistemas-actuales/README.md): Minvu Conecta y BancoEstado, y qué aplica a nuestro modelo
- [El evento, track y rúbrica](docs/evento.md)
- [Entregables y requisitos](docs/entregables.md)
- [Plan e ideas](docs/plan.md)

## Cómo trabajamos

- Una rama por tarea y pull request a `main`.
- Llaves y secretos en `.env`, nunca en el repo.

## Cómo ejecutar

Requiere Node 22. Copiar `.env.example` a `.env` y completar las llaves (nunca subirlo).

```bash
npm install
npm run dev      # app y rutas /api en local
npm test
npm run build
npm run deploy   # requiere haber corrido antes: npx wrangler login
```
