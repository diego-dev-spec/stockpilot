---
name: stockpilot-verify
description: Verifica que los cambios hechos en StockPilot no hayan roto funcionalidad clave del MVP. Usar después de refactors, cambios en componentes, servicios, hooks o lógica de stock.
disable-model-invocation: true
---

# StockPilot Verify

Usá esta skill después de implementar cambios para comprobar que el proyecto sigue funcionando correctamente y que no se rompió ninguna funcionalidad importante del MVP.

## Objetivo

Validar que los cambios recientes no afectaron el flujo principal de StockPilot y que la aplicación conserva el comportamiento esperado.

## Contexto del proyecto

StockPilot es una app web de gestión de stock para pequeños negocios que venden productos físicos.

MVP actual:
- crear productos
- desactivar productos
- registrar movimientos de stock
- impedir stock negativo
- actualizar stock automáticamente
- trabajar con mock data por ahora

## Reglas obligatorias

1. Verificar primero qué cambió antes de revisar funcionamiento.
2. Priorizar la validación de comportamiento antes que detalles cosméticos.
3. No asumir que porque compila todo funciona bien.
4. Revisar especialmente los flujos que dependen de stock, validaciones y actualización de datos.
5. Si detectás un problema, describilo con claridad y ubicá la causa probable.
6. No corregir nada automáticamente en esta etapa, salvo que el usuario lo pida.
7. Si todo está bien, decirlo de forma concreta y resumida.
8. Si hay algo no verificable sin ejecutar, aclararlo explícitamente.

## Qué tenés que hacer

Cuando esta skill sea invocada:

1. Revisá qué archivos fueron modificados.
2. Identificá qué parte del flujo del MVP podría haber sido afectada.
3. Verificá si el cambio afecta:
   - creación de productos
   - desactivación de productos
   - registro de entradas
   - registro de salidas
   - validación de stock negativo
   - actualización automática del stock
4. Revisá si hay imports rotos, tipos inconsistentes o dependencias mal conectadas.
5. Confirmá si la estructura sigue alineada con la arquitectura por features.
6. Indicá si hace falta correr build, test o validación manual.
7. Resumí el estado final con foco en riesgo real.

## Checklist funcional base

Usá este checklist como referencia mínima:

- Se puede crear un producto nuevo correctamente.
- Un producto puede desactivarse sin romper el listado.
- Se puede registrar una entrada de stock.
- Se puede registrar una salida de stock válida.
- El sistema impide una salida si genera stock negativo.
- El stock se actualiza correctamente después de cada movimiento.
- No hay errores obvios de tipado, imports o estructura.
- La UI principal sigue mostrando información coherente.

## Formato de respuesta obligatorio

Respondé siempre con esta estructura:

### Cambios revisados
Resumí qué archivos o áreas fueron afectadas.

### Riesgos funcionales detectados
Indicá qué funcionalidades podían romperse por esos cambios.

### Resultado de verificación
Marcá qué puntos parecen correctos y cuáles generan dudas.

### Problemas encontrados
Listá errores, inconsistencias o riesgos concretos. Si no hay problemas, decilo explícitamente.

### Validaciones pendientes
Indicá qué cosas no se pudieron confirmar completamente sin ejecutar o probar manualmente.

### Conclusión
Decí si el bloque parece seguro, si necesita corrección o si requiere una verificación adicional antes de seguir.

## Restricciones importantes

- No implementes cambios automáticamente.
- No hagas refactor nuevo en esta etapa.
- No te desvíes a mejoras no relacionadas.
- Enfocate en verificar, no en rediseñar.

## Criterio de calidad

Una buena verificación para StockPilot:
- detecta roturas reales
- separa problemas confirmados de sospechas
- prioriza funcionalidad sobre detalles menores
- ayuda a decidir si se puede avanzar al próximo bloque