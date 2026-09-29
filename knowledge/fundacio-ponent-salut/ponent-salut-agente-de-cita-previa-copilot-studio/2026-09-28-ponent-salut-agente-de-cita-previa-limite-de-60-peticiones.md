---
tema: "Ponent Salut Agente de cita previa: límite de 60 peticiones por minuto de la API de citas"
tipo: correo
cliente: "Fundació Ponent Salut"
proyecto: "Ponent Salut — Agente de cita previa (Copilot Studio)"
fecha: 2026-09-28
fuente: correo
informe: 2026-09-28
canal: ["Correo"]
asunto: "Agente citas · Límites de la API"
participantes: ["Laia Puig (Algoritmia, consultora Power Platform)","Núria Camps (Fundació Ponent Salut, atención al usuario)","Iván Font (Algoritmia)"]
---

# Ponent Salut Agente de cita previa: límite de 60 peticiones por minuto de la API de citas

## Contexto
El equipo de sistemas del hospital comunicó a Núria Camps que la API de citas admite 60 peticiones por minuto por clave. Laia Puig calculó que con 25 conversaciones simultáneas del agente se puede superar ese límite en horas punta, porque cada conversación consulta la disponibilidad varias veces. Propuso guardar en caché la disponibilidad durante 60 segundos y limitar a una consulta por conversación cada 10 segundos. Iván Font lo registró como riesgo del piloto hasta probarlo con carga.

## Datos
- Límite de la API de citas: 60 peticiones por minuto por clave
- Estimación: 25 conversaciones simultáneas pueden superar el límite en hora punta
- Mitigación propuesta: caché de disponibilidad de 60 s y una consulta por conversación cada 10 s

## Decisiones
- Sin registros en este informe

## Pendientes
- Probar la mitigación con una prueba de carga de 25 conversaciones simultáneas — Laia Puig — 2026-10-02

## Estado
Límite desconocido → Riesgo identificado, mitigación propuesta
