# Prompt JATM

Este archivo sirve como documentación reutilizable para generar pruebas unitarias del backend de esta solución.

## Objetivo

Crear tests unitarios con buenas prácticas para el proyecto `AI4Devs-tdd-202602-RO`, usando `ts-jest` y respetando la estructura del backend.

## Contexto del proyecto

- Backend en `backend/` con `Express`, `TypeScript` y `Prisma`.
- Capas principales a cubrir:
  - `src/application/validator.ts`
  - `src/application/services/candidateService.ts`
  - `src/application/services/fileUploadService.ts`
  - `src/presentation/controllers/candidateController.ts`
  - `src/domain/models/`
- Los tests deben vivir en `backend/src/tests/`.
- El estilo de nombre recomendado es `Test-JATM.<modulo>.test.ts`.
- Las pruebas deben quedar documentadas con comentarios que indiquen a qué criterio de aceptación corresponden.

## Criterios de calidad

- Aislar dependencias externas con mocks.
- Usar fixtures reutilizables para payloads válidos.
- Cubrir caminos felices, errores y casos límite.
- Evitar lógica innecesaria dentro de los tests.
- Resetear mocks en `beforeEach` cuando aplique.
- Mantener los tests alineados con los criterios de aceptación del negocio.

## Recomendación de estructura

- `backend/src/tests/fixtures/`
- `backend/src/tests/Test-JATM.validator.test.ts`
- `backend/src/tests/Test-JATM.candidateService.test.ts`
- `backend/src/tests/Test-JATM.fileUploadService.test.ts`
- `backend/src/tests/Test-JATM.candidateController.test.ts`

## Uso esperado del prompt

Este archivo debe servir como referencia para pedirle a Copilot o a otro agente que genere o ajuste pruebas unitarias consistentes con esta solución, usando la estructura y reglas de la aplicación.
