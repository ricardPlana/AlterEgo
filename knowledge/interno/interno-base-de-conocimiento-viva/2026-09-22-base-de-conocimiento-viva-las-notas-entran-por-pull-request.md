---
tema: "Base de conocimiento viva: las notas entran por pull request y una persona las revisa"
tipo: correo
cliente: "Interno"
proyecto: "Interno — Base de conocimiento viva"
fecha: 2026-09-22
fuente: correo
informe: 2026-09-22
canal: ["Correo"]
asunto: "KB viva · Puerta de publicación"
participantes: ["Iván Font (Algoritmia)","Ricard Plana (Algoritmia)"]
---

# Base de conocimiento viva: las notas entran por pull request y una persona las revisa

## Contexto
Iván Font y Ricard Plana acordaron que el resumen diario no se publica directamente: n8n crea una rama y un pull request contra el repositorio de conocimiento, y una persona revisa el diff antes de hacer merge. Solo lo que está en la rama principal llega al índice que consulta el agente. El pull request lleva en su descripción el bloque de control del informe (hilos detectados, leídos y descartados) para que quien revisa vea la cobertura.

## Datos
- Flujo: informe JSON, n8n, rama y pull request, revisión humana, merge a main, índice, agente
- La descripción del pull request incluye hilos detectados, leídos, con ítem y descartados

## Decisiones
- Publicar por pull request con revisión humana y no directamente en la rama principal (Iván Font; alcance: Interno — Base de conocimiento viva)

## Pendientes
- Configurar la regla de la rama principal para exigir revisión — Ricard Plana — 2026-09-25

## Estado
Publicación directa valorada → Publicación por pull request acordada
