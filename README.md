# Base de conocimiento viva

Repositorio de conocimiento del equipo. Cada mañana un resumen de correo y reuniones entra como **pull request**; una persona lo revisa y, al hacer merge, el contenido pasa al índice que consulta el agente.

> Este repositorio es el entorno de demostración de la ponencia: clientes, proyectos y personas son **inventados**.

## Cómo entra el conocimiento

```
Copilot (resumen diario) → correo [KB] → n8n → rama + pull request → revisión humana → merge a main → índice → agente
```

1. El informe llega a n8n como JSON (esquema en `schema/kb-report.schema.json`).
2. n8n crea la rama `ingest/<fecha>-<fuente>` y un fichero `.md` por ítem.
3. El pull request lleva en la descripción el bloque de control: hilos detectados, leídos, con ítem y descartados.
4. Quien revisa comprueba proyecto, datos y que no haya nada sensible. Si todo está bien, merge.
5. El workflow `Publicar índice` sube `knowledge/` al almacenamiento y lanza el indexador.

## Estructura

```
knowledge/<cliente>/<proyecto>/<AAAA-MM-DD>-<tema>.md   una nota por ítem
schema/kb-report.schema.json                             contrato del informe JSON
scripts/validate.js                                      comprobaciones del pull request
scripts/seed-history.sh                                  reconstruye el historial de la demo
.github/workflows/                                       validación y publicación
```

## Convenciones de las notas

- Cada nota empieza con un bloque de metadatos (`tema`, `tipo`, `cliente`, `proyecto`, `fecha`, `fuente`, `informe`, `canal`, `asunto`, `participantes`).
- Secciones fijas: Contexto, Datos, Decisiones, Pendientes y, si aplica, Posiciones y Estado.
- Una nota, un proyecto. Si un hilo toca dos proyectos, son dos notas.
- Nada de enlaces internos de Outlook, Teams o SharePoint ni marcadores de cita.
- Cuando dos notas se contradicen, manda la de fecha más reciente.

## Configuración recomendada de GitHub

- Rama `main` protegida: exigir pull request antes de hacer merge.
- Variables del repositorio para el workflow de publicación: `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `STORAGE_ACCOUNT`, `KB_CONTAINER`, `SEARCH_SERVICE`, `SEARCH_INDEXER`.
- Secreto: `SEARCH_ADMIN_KEY`.
