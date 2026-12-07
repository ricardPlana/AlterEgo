---
tema: "Alvear WMS-F&O: API del WMS v2.3 y arquitectura con Service Bus"
tipo: correo
cliente: "Grupo Alvear Logística"
proyecto: "Alvear — Integración WMS-F&O"
fecha: 2026-09-21
fuente: correo
informe: 2026-09-21
canal: ["Correo"]
asunto: "WMS · API v2.3 y propuesta de integración"
participantes: ["Pau Ferrer (Grupo Alvear Logística, IT manager)","Joan Escolà (Algoritmia, desarrollador F&O)","Ricard Plana (Algoritmia)"]
---

# Alvear WMS-F&O: API del WMS v2.3 y arquitectura con Service Bus

## Contexto
Pau Ferrer envió la especificación v2.3 de la API del WMS con cuatro tipos de mensaje: recepciones, ubicaciones, movimientos de stock y expediciones. Joan Escolà propuso una cola de Azure Service Bus por tipo de mensaje y una Azure Function que traduce cada mensaje a las entidades de datos de F&O. El volumen habitual es de 1.800 recepciones al día con picos de 250 por hora. Pau Ferrer aceptó la arquitectura en principio y se comprometió a entregar credenciales de un entorno de pruebas del WMS.

## Datos
- API del WMS: versión 2.3; 4 tipos de mensaje (recepciones, ubicaciones, movimientos de stock, expediciones)
- Volumen: 1.800 recepciones al día; pico de 250 por hora
- Arquitectura propuesta: una cola de Azure Service Bus por tipo de mensaje y una Azure Function hacia entidades de datos de F&O

## Decisiones
- Aceptar en principio una cola de Service Bus por tipo de mensaje con una Azure Function de traducción a F&O (Pau Ferrer; alcance: Alvear — Integración WMS-F&O)

## Pendientes
- Entregar credenciales del entorno de pruebas del WMS — Pau Ferrer — 2026-09-22

## Estado
Sin arquitectura definida → Arquitectura aceptada en principio
