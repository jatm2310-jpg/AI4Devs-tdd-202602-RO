import { buildValidCandidate } from '../../fixtures/candidate.fixture';

const validateCandidateDataMock = jest.fn();
const candidateSaveMock = jest.fn();
const educationSaveMock = jest.fn();
const workExperienceSaveMock = jest.fn();
const resumeSaveMock = jest.fn();

jest.mock('../../../../src/application/validator', () => ({
  validateCandidateData: (...args: unknown[]) => validateCandidateDataMock(...args),
}));

jest.mock('../../../../src/domain/models/Candidate', () => ({
  Candidate: class Candidate {
    id?: number;
    education: unknown[] = [];
    workExperience: unknown[] = [];
    resumes: unknown[] = [];

    constructor(data: any) {
      Object.assign(this, data);
    }

    save() {
      return candidateSaveMock();
    }
  },
}));

jest.mock('../../../../src/domain/models/Education', () => ({
  Education: class Education {
    candidateId?: number;

    constructor(data: any) {
      Object.assign(this, data);
    }

    save() {
      return educationSaveMock();
    }
  },
}));

jest.mock('../../../../src/domain/models/WorkExperience', () => ({
  WorkExperience: class WorkExperience {
    candidateId?: number;

    constructor(data: any) {
      Object.assign(this, data);
    }

    save() {
      return workExperienceSaveMock();
    }
  },
}));

jest.mock('../../../../src/domain/models/Resume', () => ({
  Resume: class Resume {
    candidateId?: number;

    constructor(data: any) {
      Object.assign(this, data);
    }

    save() {
      return resumeSaveMock();
    }
  },
}));

import { addCandidate } from '../../../../src/application/services/candidateService';

describe('addCandidate', () => {
  beforeEach(() => {
    validateCandidateDataMock.mockReset();
    candidateSaveMock.mockReset();
    educationSaveMock.mockReset();
    workExperienceSaveMock.mockReset();
    resumeSaveMock.mockReset();
  });

  // HU-01 / CA-06: persiste candidato base y devuelve el registro guardado.
  it('saves a candidate and returns the persisted entity', async () => {
    const payload = buildValidCandidate();
    const savedCandidate = { id: 10, email: payload.email };
    candidateSaveMock.mockResolvedValue(savedCandidate);

    const result = await addCandidate(payload);

    expect(validateCandidateDataMock).toHaveBeenCalledWith(payload);
    expect(candidateSaveMock).toHaveBeenCalledTimes(1);
    expect(result).toEqual(savedCandidate);
  });

  // HU-01 / CA-06: si hay educaciones, experiencias y CV, persiste todas las relaciones.
  it('saves related entities when education, work experience and cv are present', async () => {
    const payload = buildValidCandidate();
    candidateSaveMock.mockResolvedValue({ id: 25 });
    educationSaveMock.mockResolvedValue({ id: 1 });
    workExperienceSaveMock.mockResolvedValue({ id: 2 });
    resumeSaveMock.mockResolvedValue({ id: 3 });

    await addCandidate(payload);

    expect(educationSaveMock).toHaveBeenCalledTimes(payload.educations.length);
    expect(workExperienceSaveMock).toHaveBeenCalledTimes(payload.workExperiences.length);
    expect(resumeSaveMock).toHaveBeenCalledTimes(1);
  });

  // HU-01 / CA-06 (caso límite): no persiste relaciones si no se informan.
  it('does not save related entities when optional collections are absent', async () => {
    candidateSaveMock.mockResolvedValue({ id: 30 });
    await addCandidate({ firstName: 'Ana', lastName: 'Lopez', email: 'ana@test.com' });

    expect(educationSaveMock).not.toHaveBeenCalled();
    expect(workExperienceSaveMock).not.toHaveBeenCalled();
    expect(resumeSaveMock).not.toHaveBeenCalled();
  });

  // HU-01 / CA-07: traduce error de unicidad email a mensaje funcional.
  it('maps Prisma unique-email error (P2002) to a readable message', async () => {
    const payload = buildValidCandidate();
    candidateSaveMock.mockRejectedValue({ code: 'P2002' });

    await expect(addCandidate(payload)).rejects.toThrow(
      'The email already exists in the database'
    );
  });

  // HU-01 / CA-02: si la validación falla, no intenta persistir.
  it('throws when validation fails and stops persistence', async () => {
    const payload = buildValidCandidate();
    validateCandidateDataMock.mockImplementation(() => {
      throw new Error('Invalid email');
    });

    await expect(addCandidate(payload)).rejects.toThrow('Invalid email');
    expect(candidateSaveMock).not.toHaveBeenCalled();
  });

  // HU-01 / CA-06 (caso límite): propaga errores de persistencia no mapeados.
  it('rethrows unknown persistence errors', async () => {
    const payload = buildValidCandidate();
    const unknownError = new Error('database timeout');
    candidateSaveMock.mockRejectedValue(unknownError);

    await expect(addCandidate(payload)).rejects.toThrow('database timeout');
  });
});
