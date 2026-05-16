# Tests unitarios backend

Este directorio contiene tests unitarios con `ts-jest`, organizados por capas para facilitar mantenimiento y lectura.

## Estructura

- `tests/unit/application/validator.test.ts`
- `tests/unit/application/services/candidateService.test.ts`
- `tests/unit/application/services/fileUploadService.test.ts`
- `tests/unit/presentation/controllers/candidateController.test.ts`
- `tests/unit/fixtures/candidate.fixture.ts`

## Historias y criterios cubiertos

### HU-01: Alta de candidato

- CA-01: Debe aceptar un candidato con datos obligatorios válidos.
- CA-02: Debe rechazar campos inválidos (nombre, email, teléfono, dirección).
- CA-03: Debe validar correctamente educación y experiencia laboral.
- CA-04: Debe validar la estructura del CV cuando se informa.
- CA-05: Debe permitir payloads de edición cuando llega `id` (no obliga campos).
- CA-06: Debe persistir candidato y sus entidades relacionadas.
- CA-07: Debe devolver error legible si el email ya existe (`P2002`).

### HU-02: Subida de archivo CV

- CA-01: Solo acepta PDF y DOCX.
- CA-02: Si el archivo es inválido o no llega archivo, responde 400.
- CA-03: Si Multer o la subida falla, responde 500 con el mensaje de error.
- CA-04: En éxito devuelve `filePath` y `fileType`.

> Cada test incluye un comentario indicando el criterio exacto que verifica.
