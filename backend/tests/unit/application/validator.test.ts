import { validateCandidateData } from '../../../src/application/validator';
import { buildValidCandidate } from '../fixtures/candidate.fixture';

describe('validateCandidateData', () => {
  // HU-01 / CA-01: acepta un candidato con datos válidos obligatorios y opcionales.
  it('does not throw with a valid candidate payload', () => {
    expect(() => validateCandidateData(buildValidCandidate())).not.toThrow();
  });

  // HU-01 / CA-02: rechaza nombre inválido por longitud mínima.
  it('throws for firstName shorter than 2 chars', () => {
    const payload = { ...buildValidCandidate(), firstName: 'A' };
    expect(() => validateCandidateData(payload)).toThrow('Invalid name');
  });

  // HU-01 / CA-02: rechaza apellido con caracteres no permitidos.
  it('throws for lastName containing digits', () => {
    const payload = { ...buildValidCandidate(), lastName: 'Lopez1' };
    expect(() => validateCandidateData(payload)).toThrow('Invalid name');
  });

  // HU-01 / CA-02: rechaza email inválido.
  it('throws for invalid email format', () => {
    const payload = { ...buildValidCandidate(), email: 'wrong-email' };
    expect(() => validateCandidateData(payload)).toThrow('Invalid email');
  });

  // HU-01 / CA-02: teléfono es opcional, pero si existe debe cumplir formato.
  it('throws for invalid phone when provided', () => {
    const payload = { ...buildValidCandidate(), phone: '123' };
    expect(() => validateCandidateData(payload)).toThrow('Invalid phone');
  });

  // HU-01 / CA-02: dirección no debe superar longitud máxima.
  it('throws for address longer than 100 chars', () => {
    const payload = { ...buildValidCandidate(), address: 'a'.repeat(101) };
    expect(() => validateCandidateData(payload)).toThrow('Invalid address');
  });

  // HU-01 / CA-03: valida institución de educación.
  it('throws when education institution is missing', () => {
    const payload = {
      ...buildValidCandidate(),
      educations: [{ title: 'Informatica', startDate: '2018-09-01' }],
    };

    expect(() => validateCandidateData(payload)).toThrow('Invalid institution');
  });

  // HU-01 / CA-03: valida formato de fecha de educación.
  it('throws when education startDate has invalid format', () => {
    const payload = {
      ...buildValidCandidate(),
      educations: [
        {
          institution: 'UPM',
          title: 'Informatica',
          startDate: '01-09-2018',
        },
      ],
    };

    expect(() => validateCandidateData(payload)).toThrow('Invalid date');
  });

  // HU-01 / CA-03: valida límite de descripción de experiencia.
  it('throws when work experience description exceeds 200 chars', () => {
    const payload = {
      ...buildValidCandidate(),
      workExperiences: [
        {
          company: 'Tech Corp',
          position: 'Developer',
          description: 'x'.repeat(201),
          startDate: '2022-07-01',
        },
      ],
    };

    expect(() => validateCandidateData(payload)).toThrow('Invalid description');
  });

  // HU-01 / CA-04: valida estructura de CV cuando llega objeto con contenido.
  it('throws when cv is present but has invalid shape', () => {
    const payload = { ...buildValidCandidate(), cv: { filePath: 123 } as any };
    expect(() => validateCandidateData(payload)).toThrow('Invalid CV data');
  });

  // HU-01 / CA-04 (caso límite): si cv es objeto vacío, no se fuerza validación de campos.
  it('does not throw when cv is an empty object', () => {
    const payload = { ...buildValidCandidate(), cv: {} };
    expect(() => validateCandidateData(payload)).not.toThrow();
  });

  // HU-01 / CA-05: si viene id (edición), no obliga validaciones de obligatorios.
  it('returns without validating mandatory fields when id is present', () => {
    const payload = { id: 99, firstName: '', email: 'not-an-email' };
    expect(() => validateCandidateData(payload)).not.toThrow();
  });
});
