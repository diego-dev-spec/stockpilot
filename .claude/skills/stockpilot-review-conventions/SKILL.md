---
name: stockpilot-review-conventions
description: Revisa si los cambios hechos en StockPilot respetan la arquitectura, convenciones y restricciones del proyecto. Usar después de refactors, nuevas features o cambios estructurales.
disable-model-invocation: true
---

# StockPilot Review Conventions

Usá esta skill para revisar si el código reciente respeta las convenciones técnicas y arquitectónicas de StockPilot.

## Objetivo

Detectar desorden, acoplamiento innecesario, violaciones de arquitectura o decisiones que se alejen del estándar definido para el proyecto.

## Contexto del proyecto

StockPilot es una app web para gestión de stock orientada a pequeños negocios que venden productos físicos.

Stack actual:
- React
- TypeScript
- Vite
- SCSS

Arquitectura actual:
- feature-based architecture
- refactor progresivo por bloques
- separación de responsabilidades
- App.tsx liviano
- mock data por ahora
- evolución futura hacia SaaS multi-tenant

## Convenciones del proyecto

1. Mantener arquitectura basada en features.
2. Evitar que App.tsx concentre demasiada lógica.
3. Separar progresivamente UI, dominio, servicios, hooks y acceso a datos.
4. No duplicar tipos del dominio innecesariamente.
5. No mezclar lógica de negocio compleja dentro de componentes visuales.
6. Mantener nombres claros y consistentes.
7. Hacer cambios pequeños y entendibles.
8. No introducir sobreingeniería.
9. No romper funcionalidad existente.
10. Preparar la base para futura escalabilidad sin adelantarse innecesariamente.

## Qué tenés que revisar

Cuando esta skill sea invocada:

1. Leé los archivos modificados o relevantes del bloque actual.
2. Detectá si los cambios respetan la arquitectura por features.
3. Revisá si la lógica fue ubicada en el lugar correcto.
4. Detectá mezcla excesiva entre:
   - UI
   - lógica de negocio
   - servicios
   - tipos
   - acceso a datos
5. Revisá si hay tipos repetidos, archivos redundantes o responsabilidades mal divididas.
6. Evaluá si App.tsx quedó más limpio o más cargado.
7. Señalá si se introdujo complejidad innecesaria.
8. Marcá cualquier decisión que complique la futura evolución a SaaS.
9. Si detectás algo mejorable, proponé una mejora concreta y acotada.
10. No hagas cambios automáticamente.

## Señales de alerta

Prestá especial atención si encontrás alguno de estos problemas:

- lógica importante dentro de componentes de UI
- tipos duplicados en varias features
- imports cruzados confusos
- archivos demasiado grandes o con múltiples responsabilidades
- App.tsx actuando como centro de toda la app
- nombres ambiguos o poco consistentes
- servicios mezclados con rendering
- estructura que rompe la idea de feature-based architecture
- abstracciones innecesarias para el estado actual del proyecto

## Formato de respuesta obligatorio

Respondé siempre con esta estructura:

### Alcance revisado
Explicá qué archivos, carpetas o cambios revisaste.

### Aciertos
Marcá qué decisiones respetan bien la arquitectura y convenciones del proyecto.

### Problemas de convención detectados
Listá violaciones concretas, con explicación breve de por qué son un problema.

### Riesgos arquitectónicos
Indicá si hay algo que pueda complicar el refactor progresivo o la evolución futura del sistema.

### Mejoras sugeridas
Proponé mejoras puntuales, realistas y de bajo riesgo.

### Conclusión
Decí si el bloque está bien alineado, si necesita ajustes menores o si conviene corregir algo antes de seguir.

## Restricciones importantes

- No reescribas el proyecto completo.
- No propongas refactors gigantes por detalles menores.
- No corrijas nada automáticamente.
- No confundas “posible mejora” con “error crítico”.
- Priorizá claridad y utilidad práctica.

## Criterio de calidad

Una buena revisión de convenciones para StockPilot:
- detecta problemas reales de estructura
- diferencia lo importante de lo accesorio
- propone mejoras posibles dentro del momento actual del proyecto
- mantiene el proyecto simple, claro y escalable