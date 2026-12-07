# Alter Ego: una base de conocimiento viva

Repositorio de demostración de **"Tu alter ego agéntico"**, la sesión de Ricard Plana e Iván Font en **Bizz Summit 2026**.

Cada mañana llega un resumen del correo como JSON. Un flujo de **n8n** lo convierte en una nota Markdown por tema y abre un **pull request** contra este repositorio. Una persona lo revisa y, al hacer merge, las notas quedan disponibles para el agente de **Copilot Studio**. Este responde en Teams citando de qué nota sale cada dato.

- Post de la ponencia: [Tu alter ego agéntico: una base de conocimiento viva](https://www.survivingdynamics.com/es/blog/tu-alter-ego-agentico-bizz-summit-2026/)
- Diapositivas (PDF): [tu-alter-ego-agentico-bizz-summit-2026.pdf](https://www.survivingdynamics.com/downloads/ponencias/tu-alter-ego-agentico-bizz-summit-2026.pdf)
- Flujo de n8n: [`n8n/alter-ego.workflow.json`](n8n/alter-ego.workflow.json)

> **Todos los datos son inventados.** Los clientes (Norvent Climatización, Grupo Alvear Logística, Fundació Ponent Salut), sus proyectos y las personas que aparecen en las notas son ficticios. Los únicos nombres reales son los de los dos ponentes.

## El recorrido completo

```mermaid
flowchart TB
    subgraph entrada ["1 · Entra el resumen"]
        direction LR
        A["Resumen diario<br/>(Cowork)"] -->|"correo [KB]<br/>con el JSON"| B["n8n<br/>webhook /kb"]
        B --> C["Rama ingest/…<br/>una nota .md por ítem"]
    end
    subgraph revision ["2 · Una persona lo revisa"]
        direction LR
        D["Pull request<br/>con el bloque de control"] --> E{"Revisión<br/>humana"}
        E -.->|"cambios o cierre"| D
        E -->|merge| F[("main<br/>knowledge/")]
    end
    subgraph consulta ["3 · El agente lo consulta"]
        direction LR
        G["Agente de Copilot Studio<br/>(Teams)"] -->|"responde citando<br/>la nota y su fecha"| H(("Persona"))
    end
    entrada --> revision --> consulta
```

Solo lo que llega a `main` lo puede leer el agente. El pull request es la puerta: el agente nunca escribe en la base y nada entra sin que una persona lo haya leído.

## El flujo de n8n

![El flujo AlterEgo abierto en n8n: catorce nodos, del webhook al aviso al revisor](docs/img/n8n-canvas.png)

Los triángulos rojos indican las credenciales que hay que configurar al importarlo (ver [Puesta en marcha](#puesta-en-marcha)).

```mermaid
flowchart TB
    subgraph s1 ["1 · Leer el informe"]
        direction LR
        W["Webhook<br/>POST /kb"] --> CO["Code<br/>valida el informe<br/>y prepara las notas"]
    end
    subgraph s2 ["2 · Escribir las notas en una rama"]
        direction LR
        S["GET sha main"] --> R["POST rama"] --> RI["Recuperar items"] --> N["Crear nota<br/>(una por ítem)"]
    end
    subgraph s3 ["3 · Dar contexto a quien revisa"]
        direction LR
        CP["Carpetas de proyecto"] --> L["Listar notas<br/>publicadas"] --> MC["Montar contexto"]
    end
    subgraph s4 ["4 · Abrir el PR y avisar"]
        direction LR
        PR["Crear PR"] --> RW["Respond to Webhook"] --> Q{"¿Necesita<br/>atención?"}
        Q -->|sí| E["Etiquetar PR"] --> AV["Avisar revisor<br/>(tarjeta en Teams)"]
        Q -->|no| AV
    end
    s1 --> s2 --> s3 --> s4
```

| Nodo | Qué hace |
| --- | --- |
| **Webhook** | Recibe el informe por `POST /webhook/kb`, protegido con autenticación por cabecera. Acepta el JSON como objeto o como texto (por ejemplo, el cuerpo de un correo). |
| **Code** | Extrae el JSON y comprueba que tenga `items` y `control`. Genera una nota por ítem en `knowledge/<cliente>/<proyecto>/<fecha>-<tema>.md`, con sus metadatos y secciones fijas. Calcula el nombre de la rama y la descripción del pull request. |
| **GET sha main** / **POST rama** | Leen el último commit de `main` y crean la rama `ingest/<informe>-<fuente>-<HHMMSS>`. La hora permite relanzar el mismo informe sin colisión. |
| **Recuperar items** / **Crear nota** | Escriben cada nota en la rama, con un commit `kb: <ruta>` por fichero. |
| **Carpetas de proyecto** / **Listar notas publicadas** / **Montar contexto** | Buscan en `main` las notas que ya existían de esos proyectos y añaden a la descripción del PR una tabla con las cinco más recientes. Así, quien revisa ve si una nota nueva completa o sustituye a otra. |
| **Crear PR** | Abre el pull request `KB <informe> <fuente>` contra `main`. |
| **Respond to Webhook** | Devuelve la URL y el número del PR, y cuántas notas lleva. |
| **¿Necesita atención?** / **Etiquetar PR** | Si la cobertura es incompleta o hay ítems sin proyecto, etiqueta el PR con `cobertura-incompleta` o `sin-proyecto`. |
| **Avisar revisor** | Envía una tarjeta adaptable a Teams con las notas nuevas, la cobertura, los pendientes con fecha y un botón para revisar el PR. |

## La revisión en GitHub

```mermaid
sequenceDiagram
    participant N as n8n
    participant G as GitHub
    participant R as Revisor
    participant T as Teams
    N->>G: rama ingest/… + notas + pull request
    G->>G: Validar notas (validate-pr.yml)
    N->>T: tarjeta "Conocimiento pendiente de revisión"
    R->>G: revisa el diff y la lista de comprobación
    R->>G: merge a main
    G->>T: tarjeta "Conocimiento publicado" (notify-merge.yml)
    G->>G: Publicar índice (publish-index.yml, plantilla)
```

`scripts/validate.js` comprueba cada nota sin dependencias externas:

- Que tenga los metadatos obligatorios.
- Que la fecha sea válida y coincida con el nombre del fichero.
- Que la ruta sea `knowledge/<cliente>/<proyecto>/<fichero>.md`.
- Que no queden marcadores de cita, notas al pie, etiquetas HTML ni enlaces internos de Microsoft 365.

## El informe que recibe el webhook

El contrato está en [`schema/kb-report.schema.json`](schema/kb-report.schema.json) y hay un informe completo de ejemplo en [`examples/informe-2026-09-25.json`](examples/informe-2026-09-25.json). Resumido:

```jsonc
{
  "informe": "2026-09-25",          // día que resume
  "ventana": "2026-09-25 00:00–23:59",
  "fuente": "correo",               // correo | teams | reuniones
  "generado": "2026-09-26 06:30",
  "items": [                        // un ítem = una nota
    {
      "tema": "…", "tipo": "correo", "cliente": "…", "proyecto": "…", "fecha": "2026-09-25",
      "canal": ["Correo"], "asunto": "…",
      "participantes": [{ "nombre": "…", "organizacion": "…" }],
      "contexto": "…", "datos": ["…"],
      "decisiones": [{ "decision": "…", "quien": "…", "alcance": "…" }],
      "pendientes": [{ "accion": "…", "responsable": "…", "vencimiento": "2026-10-02" }],
      "posiciones": [], "estado": { "anterior": "…", "nuevo": "…" }
    }
  ],
  "control": {                      // lo que ve quien revisa
    "fuente": "correo",
    "hilos_detectados": 40, "hilos_leidos": 40, "hilos_con_item": 4,
    "cobertura_completa": true, "motivo_cobertura": "ninguno",
    "items_sin_proyecto": 0,
    "descartados": [{ "motivo": "newsletters y marketing", "n": 3, "ejemplos": ["…"] }]
  }
}
```

El bloque `control` es lo que hace revisable el resumen. Dice cuántos hilos había, cuántos se leyeron y qué se descartó y por qué. Si la cobertura no es completa o hay ítems sin proyecto, la descripción del PR lo avisa y el PR lleva una etiqueta.

## Puesta en marcha

1. **Repositorio.** Haz un fork o crea el tuyo con esta estructura. Protege `main` para exigir pull request antes del merge y pon en `.github/CODEOWNERS` quién revisa.
2. **Importar el flujo.** En n8n, *Import from file* con [`n8n/alter-ego.workflow.json`](n8n/alter-ego.workflow.json). Se importa inactivo y con el informe de ejemplo fijado en el webhook.
3. **Apuntar a tu repositorio.** El flujo escribe en `ricardPlana/AlterEgo`. Cámbialo por el tuyo en:
   - la URL de **GET sha main**, **POST rama**, **Listar notas publicadas**, **Crear PR** y **Etiquetar PR**;
   - los campos *Owner* y *Repository* de **Crear nota**.
4. **Credenciales.**
   - *GitHub API* en los seis nodos de GitHub. Un token de grano fino limitado a este repositorio, con *Contents*, *Pull requests* e *Issues* en lectura y escritura.
   - *Header Auth* en el **Webhook**: el nombre y el valor de la cabecera que tendrá que enviar quien llame.
5. **Aviso en Teams.** En **Avisar revisor**, sustituye `REPLACE_WITH_YOUR_OWN_POWER_AUTOMATE_TRIGGER_URL` por la URL de un flujo de Power Automate o un workflow de Teams que publique la tarjeta adaptable en el canal de quien revisa.
6. **Probar.** Con el informe fijado, *Execute workflow* crea una rama y un pull request de ejemplo en tu repositorio. También puedes llamar a la URL de prueba:

   ```bash
   curl -X POST "https://<tu-n8n>/webhook-test/kb" \
     -H "Content-Type: application/json" \
     -H "<tu-cabecera>: <tu-valor>" \
     --data @examples/informe-2026-09-25.json
   ```

7. **Activar.** Cuando el PR de prueba sea correcto, activa el flujo y conecta el resumen diario a `https://<tu-n8n>/webhook/kb`.

Para los workflows de GitHub Actions:

- Secreto `TEAMS_WEBHOOK_URL` para `notify-merge.yml`.
- `publish-index.yml` es una **plantilla no probada** que sube `knowledge/` a Azure Blob Storage y lanza un indexador de Azure AI Search. Necesita:
  - las variables `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `STORAGE_ACCOUNT`, `KB_CONTAINER`, `SEARCH_SERVICE` y `SEARCH_INDEXER`;
  - el secreto `SEARCH_ADMIN_KEY`.

## Estructura

```
knowledge/<cliente>/<proyecto>/<AAAA-MM-DD>-<tema>.md   una nota por ítem
n8n/alter-ego.workflow.json                              flujo de n8n (inactivo, sin credenciales)
examples/informe-2026-09-25.json                         informe de ejemplo que cumple el esquema
schema/kb-report.schema.json                             contrato del informe JSON
scripts/validate.js                                      comprobaciones de las notas
scripts/seed-history.sh                                  reconstruye el historial de la demo
.github/workflows/                                       validación, aviso de merge y publicación
docs/img/                                                capturas
```

## Convenciones de las notas

- Cada nota empieza con un bloque de metadatos: `tema`, `tipo`, `cliente`, `proyecto`, `fecha`, `fuente`, `informe`, `canal`, `asunto` y `participantes`.
- Secciones fijas: Contexto, Datos, Decisiones, Pendientes y, si aplica, Posiciones y Estado.
- Una nota, un proyecto. Si un hilo toca dos proyectos, son dos notas.
- Nada de enlaces internos de Outlook, Teams o SharePoint ni marcadores de cita.
- Cuando dos notas se contradicen, manda la de fecha más reciente.

## El alter ego informa; no decide

El agente que consulta estas notas tiene cuatro reglas:

- Citar de qué nota y de qué fecha sale cada respuesta.
- Decir «no consta» cuando la base no tiene el dato.
- No asumir compromisos en nombre de nadie.
- Limitar lo que cada persona puede consultar.

El correo es información personal. Antes de usar esto con datos reales, decide quién puede leer qué y revisa qué entra en el repositorio.

## Licencia

[MIT](LICENSE)
