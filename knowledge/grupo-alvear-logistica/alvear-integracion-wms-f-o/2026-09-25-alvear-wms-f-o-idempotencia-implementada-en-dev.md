---
tema: "Alvear WMS-F&O: idempotencia implementada en DEV y repetición de la prueba sin duplicados"
tipo: correo
cliente: "Grupo Alvear Logística"
proyecto: "Alvear — Integración WMS-F&O"
fecha: 2026-09-25
fuente: correo
informe: 2026-09-25
canal: ["Correo"]
asunto: "WMS · Resultado de la prueba de idempotencia"
participantes: ["Joan Escolà (Algoritmia, desarrollador F&O)","Pau Ferrer (Grupo Alvear Logística, IT manager)"]
---

# Alvear WMS-F&O: idempotencia implementada en DEV y repetición de la prueba sin duplicados

## Contexto
Joan Escolà implementó la idempotencia con WmsMessageId en DEV antes de lo previsto y repitió la prueba: de 500 recepciones, 0 duplicados, con 61 reintentos del WMS descartados por la clave. Pau Ferrer confirmó los resultados y pidió repetir la prueba con 2.000 recepciones para reproducir un día completo de volumen.

## Datos
- Prueba: 500 recepciones, 0 duplicados
- 61 reintentos del WMS descartados por WmsMessageId
- Siguiente prueba: 2.000 recepciones (volumen de un día completo)

## Decisiones
- Sin registros en este informe

## Pendientes
- Repetir la prueba con 2.000 recepciones — Joan Escolà — 2026-09-30

## Estado
Duplicados del 7,4 % → 0 duplicados en la prueba de 500 recepciones
