---
tema: "Alvear WMS-F&O: clave de idempotencia aceptada y fecha de UAT"
tipo: correo
cliente: "Grupo Alvear Logística"
proyecto: "Alvear — Integración WMS-F&O"
fecha: 2026-09-24
fuente: correo
informe: 2026-09-24
canal: ["Correo"]
asunto: "WMS · Solución a duplicados"
participantes: ["Pau Ferrer (Grupo Alvear Logística, IT manager)","Joan Escolà (Algoritmia, desarrollador F&O)","Ricard Plana (Algoritmia)"]
---

# Alvear WMS-F&O: clave de idempotencia aceptada y fecha de UAT

## Contexto
Pau Ferrer aceptó la solución propuesta para los duplicados: F&O descartará los mensajes cuyo WmsMessageId ya haya sido procesado y enviará a una cola de mensajes fallidos los que fallen cinco veces. Joan Escolà se comprometió a implementarla en DEV antes del 2026-09-30 y ambos fijaron las pruebas de aceptación de usuario (UAT) para el 2026-10-13.

## Datos
- Clave de idempotencia: WmsMessageId
- Cola de mensajes fallidos tras 5 intentos fallidos
- Implementación en DEV: antes del 2026-09-30
- UAT: 2026-10-13

## Decisiones
- Resolver los duplicados con WmsMessageId como clave de idempotencia y cola de mensajes fallidos tras 5 intentos (Pau Ferrer; alcance: Alvear — Integración WMS-F&O)
- Fijar la UAT de la integración el 2026-10-13 (Pau Ferrer, Joan Escolà; alcance: Alvear — Integración WMS-F&O)

## Pendientes
- Implementar la idempotencia en DEV y repetir la prueba de 500 recepciones — Joan Escolà — 2026-09-30

## Estado
Solución propuesta → Solución aceptada y UAT fechada
