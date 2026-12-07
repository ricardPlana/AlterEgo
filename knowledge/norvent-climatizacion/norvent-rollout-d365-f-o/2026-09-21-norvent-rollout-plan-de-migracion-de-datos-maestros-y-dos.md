---
tema: "Norvent Rollout: plan de migración de datos maestros y dos cargas de prueba"
tipo: correo
cliente: "Norvent Climatización"
proyecto: "Norvent — Rollout D365 F&O"
fecha: 2026-09-21
fuente: correo
informe: 2026-09-21
canal: ["Correo"]
asunto: "Norvent · Plan de migración de datos"
participantes: ["Joan Escolà (Algoritmia, desarrollador F&O)","Andreu Solé (Norvent Climatización, dirección de operaciones)","Marta Vilalta (Algoritmia, PM)"]
---

# Norvent Rollout: plan de migración de datos maestros y dos cargas de prueba

## Contexto
Joan Escolà describió el plan de migración de datos maestros con paquetes DMF. Se harán dos cargas de prueba completas antes del go-live: la primera el 2026-10-19 y la segunda el 2026-11-16. Las cifras a migrar son 4.200 artículos, 610 proveedores y 1.350 clientes, más los saldos de apertura. Andreu Solé debe entregar el maestro de artículos depurado, porque el actual tiene unos 900 artículos sin movimiento en tres años que Joan Escolà propone no migrar.

## Datos
- Artículos: 4.200; proveedores: 610; clientes: 1.350
- Carga de prueba 1: 2026-10-19; carga de prueba 2: 2026-11-16
- Herramienta: paquetes DMF (Data Management Framework)
- Unos 900 artículos sin movimiento en tres años, propuestos para no migrar
- Saldos de apertura con fecha de corte 2027-01-01

## Decisiones
- Migrar con paquetes DMF y no con hojas de Excel (Joan Escolà; alcance: Norvent — Rollout D365 F&O)

## Pendientes
- Entregar el maestro de artículos depurado — Andreu Solé — 2026-10-09
- Confirmar qué artículos sin movimiento se excluyen de la migración — Andreu Solé — 2026-10-09

## Posiciones
- Joan Escolà: No migrar los artículos sin movimiento en tres años (Reduce el volumen de cada carga y el ruido en Compras y Almacén)
