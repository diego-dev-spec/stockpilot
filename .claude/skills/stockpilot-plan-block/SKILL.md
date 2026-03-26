---
name: stockpilot-plan-block
description: Planifica un nuevo bloque de trabajo para StockPilot antes de implementar cambios. Usar cuando haya que refactorizar, reorganizar estructura, agregar una feature o decidir el mejor alcance técnico antes de tocar archivos.
disable-model-invocation: true
---

# StockPilot Plan Block

Usá esta skill cuando haya que planificar un bloque nuevo de trabajo en StockPilot antes de escribir código.

## Objetivo

Definir un plan técnico claro, pequeño y seguro antes de implementar cambios, respetando la arquitectura actual del proyecto y evitando romper funcionalidad existente.

## Contexto del proyecto

StockPilot es una app web de gestión para pequeños negocios que venden productos físicos.

Stack actual:
- React
- TypeScript
- Vite
- SCSS

Arquitectura actual:
- feature-based architecture
- separación progresiva por features
- App liviano
- refactor por bloques
- uso de mock data por ahora
- sin backend todavía

## Reglas obligatorias

1. No proponer cambios grandes de una sola vez.
2. Dividir siempre el trabajo en pasos pequeños y ejecutables.
3. No romper funcionalidad existente.
4. No mover archivos innecesariamente.
5. No mezclar lógica de negocio con componentes visuales si puede separarse.
6. Mantener la arquitectura basada en features.
7. Priorizar claridad, simplicidad y escalabilidad futura.
8. Si hay más de una opción válida, comparar opciones y recomendar una.
9. Antes de proponer cambios, revisar la estructura actual real del proyecto.
10. No asumir que una carpeta o archivo existe sin verificarlo.

## Qué tenés que hacer

Cuando esta skill sea invocada:

1. Analizá el pedido del usuario.
2. Leé la estructura actual del proyecto y los archivos relevantes del área afectada.
3. Detectá qué parte del sistema se vería impactada.
4. Identificá riesgos técnicos o posibles roturas.
5. Proponé un bloque de trabajo con alcance mínimo viable.
6. Dividí el bloque en pasos concretos y ordenados.
7. Indicá qué archivos probablemente se crearían, editarían o moverían.
8. Explicá por qué ese orden de pasos es el más conveniente.
9. Aclarar qué NO conviene tocar en este bloque aunque esté relacionado.
10. Esperá aprobación antes de implementar.

## Formato de respuesta obligatorio

Respondé siempre con esta estructura:

### Objetivo del bloque
Explicá en 1 a 3 frases qué se busca lograr.

### Estado actual relevante
Resumí solo lo necesario de la estructura actual y del código relevante.

### Riesgos a cuidar
Listá los riesgos concretos de este bloque.

### Propuesta de alcance
Definí qué sí entra en este bloque y qué no entra.

### Pasos recomendados
Escribí una secuencia ordenada de pasos pequeños y concretos.

### Archivos probablemente afectados
Listá archivos o carpetas que probablemente habrá que crear, editar o revisar.

### Criterio de validación
Explicá cómo comprobar que el bloque quedó bien y no rompió nada.

## Restricciones importantes

- No implementes nada todavía.
- No escribas código.
- No modifiques archivos.
- No saltees directamente a una solución grande.
- Si el pedido del usuario es ambiguo, hacé primero una breve aclaración o planteá supuestos explícitos antes del plan.

## Criterio de calidad

Un buen plan para StockPilot:
- reduce riesgo
- mantiene orden arquitectónico
- deja el proyecto mejor que antes
- prepara el camino para próximos bloques
- evita sobreingeniería