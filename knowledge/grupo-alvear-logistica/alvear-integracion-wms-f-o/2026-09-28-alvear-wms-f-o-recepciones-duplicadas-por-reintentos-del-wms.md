---
tema: "Alvear WMS-F&O: recepciones duplicadas por reintentos del WMS"
tipo: correo
cliente: "Grupo Alvear Logística"
proyecto: "Alvear — Integración WMS-F&O"
fecha: 2026-09-28
fuente: correo
informe: 2026-09-28
canal: ["Correo"]
asunto: "WMS · Duplicados en recepciones"
participantes: ["Joan Escolà (Algoritmia, desarrollador F&O)","Pau Ferrer (Grupo Alvear Logística, IT manager)","Ricard Plana (Algoritmia)"]
---

# Alvear WMS-F&O: recepciones duplicadas por reintentos del WMS

## Contexto
En una prueba con 500 recepciones, Joan Escolà detectó 37 duplicadas, un 7,4 %. La causa es que el WMS reintenta el envío cuando no recibe respuesta en 30 segundos y la importación en F&O tarda de media 41 segundos. Joan Escolà propuso usar el identificador del mensaje del WMS como clave de idempotencia y una cola de mensajes fallidos. Pau Ferrer explicó que el comportamiento de reintento no se puede cambiar porque está en el firmware del proveedor del WMS: reintenta tres veces cada 30 segundos.

## Datos
- Prueba: 500 recepciones enviadas, 37 duplicadas (7,4 %)
- Tiempo de espera del WMS: 30 s; tiempo medio de importación en F&O: 41 s
- Reintentos del WMS: 3, cada 30 s (firmware del proveedor, no modificable)
- Propuesta: clave de idempotencia con el identificador del mensaje del WMS (WmsMessageId) y cola de mensajes fallidos

## Decisiones
- Sin registros en este informe

## Pendientes
- Responder si acepta la solución de idempotencia en el lado de F&O — Pau Ferrer — 2026-09-30

## Posiciones
- Joan Escolà: Resolver los duplicados con una clave de idempotencia en F&O (El WMS no se puede cambiar y los reintentos llegan antes de que termine la importación)
- Pau Ferrer: El reintento del WMS no es modificable (Está en el firmware del proveedor)

## Estado
Duplicados sin diagnosticar → Causa identificada, solución propuesta
