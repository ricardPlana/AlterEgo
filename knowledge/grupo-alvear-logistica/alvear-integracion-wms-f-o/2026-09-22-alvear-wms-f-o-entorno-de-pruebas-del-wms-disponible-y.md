---
tema: "Alvear WMS-F&O: entorno de pruebas del WMS disponible y primera prueba de conectividad"
tipo: correo
cliente: "Grupo Alvear Logística"
proyecto: "Alvear — Integración WMS-F&O"
fecha: 2026-09-22
fuente: correo
informe: 2026-09-22
canal: ["Correo"]
asunto: "WMS · Credenciales sandbox"
participantes: ["Pau Ferrer (Grupo Alvear Logística, IT manager)","Joan Escolà (Algoritmia, desarrollador F&O)"]
---

# Alvear WMS-F&O: entorno de pruebas del WMS disponible y primera prueba de conectividad

## Contexto
Pau Ferrer entregó el martes a las 16:00 las credenciales del entorno de pruebas del WMS y el certificado del cliente para el canal seguro. Joan Escolà confirmó esa misma tarde la conectividad: la Azure Function recibe mensajes de recepción del entorno de pruebas y los deposita en la cola de Service Bus. Quedan por probar los otros tres tipos de mensaje.

## Datos
- Entorno de pruebas del WMS disponible desde 2026-09-22 16:00
- Conectividad verificada solo para mensajes de recepción; pendientes ubicaciones, movimientos de stock y expediciones

## Decisiones
- ninguno

## Pendientes
- Probar los mensajes de ubicaciones, movimientos de stock y expediciones — Joan Escolà — 2026-09-25

## Estado
Pendiente de credenciales → Conectividad de recepciones verificada
