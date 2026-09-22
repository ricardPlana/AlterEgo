---
tema: "Norvent Portal de proveedores: autenticación con Microsoft Entra External ID"
tipo: correo
cliente: "Norvent Climatización"
proyecto: "Norvent — Portal de proveedores (Power Pages)"
fecha: 2026-09-21
fuente: correo
informe: 2026-09-21
canal: ["Correo"]
asunto: "Portal proveedores · Diseño de acceso y alta"
participantes: ["Laia Puig (Algoritmia, consultora Power Platform)","Carla Ribó (Norvent Climatización, responsable de compras)","Ricard Plana (Algoritmia)"]
---

# Norvent Portal de proveedores: autenticación con Microsoft Entra External ID

## Contexto
Laia Puig presentó el diseño de acceso al portal en Power Pages. Los proveedores se autenticarán con Microsoft Entra External ID mediante correo y código de un solo uso, sin cuentas locales ni contraseñas gestionadas por Norvent. El alta de proveedor tendrá cinco pasos: datos fiscales, contactos, cuenta bancaria, documentos y aceptación de condiciones. Carla Ribó confirmó el diseño y pidió que las cuentas bancarias nuevas queden bloqueadas hasta que Compras las valide.

## Datos
- Autenticación: Microsoft Entra External ID con correo y código de un solo uso
- Alta de proveedor en 5 pasos
- Proveedores activos: 200; piloto previsto con 15
- Cuentas bancarias nuevas bloqueadas hasta la validación de Compras

## Decisiones
- Autenticar a los proveedores con Entra External ID y código de un solo uso, sin cuentas locales (Carla Ribó; alcance: Norvent — Portal de proveedores (Power Pages))
- Bloquear las cuentas bancarias nuevas hasta su validación por Compras (Carla Ribó; alcance: Norvent — Portal de proveedores (Power Pages))

## Pendientes
- Entregar los textos legales y las condiciones de uso del portal — Carla Ribó — 2026-10-02

## Estado
Diseño de acceso en definición → Diseño de acceso aprobado
