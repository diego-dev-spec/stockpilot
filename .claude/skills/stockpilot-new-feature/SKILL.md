---
name: stockpilot-new-feature
description: Crea el plan y scaffolding inicial de una nueva feature en StockPilot respetando la arquitectura basada en features y el estado actual del proyecto.
disable-model-invocation: true
---

# StockPilot New Feature

Usá esta skill cuando haya que agregar una nueva feature o módulo dentro de StockPilot.

## Objetivo

Definir y crear la base inicial de una nueva feature sin romper la arquitectura del proyecto, manteniendo claridad, separación de responsabilidades y escalabilidad futura.

## Contexto del proyecto

StockPilot es una app web de gestión para pequeños negocios que venden productos físicos.

Estado actual del proyecto:
- frontend en React + TypeScript + Vite
- arquitectura por features
- uso de mock data
- refactor progresivo por bloques
- App.tsx debe mantenerse liviano
- evolución futura a SaaS multi-tenant
- futuras áreas posibles: ventas, clientes, compras, caja, gastos, reportes, facturación

## Reglas obligatorias

1. Toda nueva feature debe respetar la arquitectura feature-based.
2. No crear estructura innecesaria si la feature todavía es simple.
3. Mantener nombres claros, consistentes y específicos.
4. No duplicar tipos del dominio si ya existen o pueden centralizarse.
5. No mezclar UI con lógica de negocio compleja.
6. Mantener App.tsx lo más liviano posible.
7. La feature debe integrarse sin romper funcionalidades existentes.
8. Si la feature todavía no necesita hooks, services o types separados, no inventarlos por obligación.
9. Si la feature sí los necesita, separarlos desde el inicio de forma ordenada.
10. Siempre priorizar una base sólida pero simple.

## Estructura sugerida

Cuando sea razonable, una nueva feature puede incluir:

- `components/`
- `hooks/`
- `services/`
- `types/`

Ubicación esperada:

- `src/features/<feature-name>/`

Pero esta estructura no debe aplicarse mecánicamente si la feature es demasiado pequeña.

## Qué tenés que hacer

Cuando esta skill sea invocada:

1. Analizá qué feature quiere agregar el usuario.
2. Determiná si corresponde crear una feature nueva o extender una ya existente.
3. Revisá la estructura actual del proyecto antes de proponer carpetas.
4. Proponé un alcance inicial mínimo y razonable.
5. Definí la estructura necesaria para esta feature, sin sobreingeniería.
6. Indicá qué carpetas y archivos conviene crear primero.
7. Señalá cómo se integraría la nueva feature con el resto del proyecto.
8. Aclará si la feature requiere:
   - types propios
   - servicios
   - hooks
   - mock data
   - componentes contenedores o presentacionales
9. Si corresponde, proponé scaffolding inicial.
10. Esperá aprobación antes de implementar.

## Formato de respuesta obligatorio

Respondé siempre con esta estructura:

### Feature solicitada
Explicá qué módulo o funcionalidad se quiere agregar.

### Evaluación inicial
Decí si conviene crear una feature nueva o extender una existente, y por qué.

### Alcance mínimo recomendado
Definí cuál debería ser el primer alcance útil y seguro para esta feature.

### Estructura propuesta
Mostrá las carpetas y archivos que convendría crear.

### Integración con el proyecto actual
Explicá cómo se conectaría esta feature con la arquitectura actual.

### Riesgos o cuidados
Indicá qué errores conviene evitar al crear esta feature.

### Próximo paso recomendado
Decí cuál debería ser el siguiente paso concreto después de aprobar el plan.

## Restricciones importantes

- No crear una megaestructura por anticipación.
- No forzar capas innecesarias.
- No mezclar decisiones futuras de backend con necesidades inmediatas del frontend.
- No implementar nada sin aprobación del usuario.
- No romper la arquitectura actual por apuro.

## Criterio de calidad

Una buena nueva feature en StockPilot:
- entra limpia en la estructura actual
- resuelve una necesidad real
- no complica el proyecto antes de tiempo
- deja una base clara para seguir creciendo