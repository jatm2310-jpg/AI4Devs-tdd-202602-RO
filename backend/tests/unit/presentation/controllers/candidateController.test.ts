const addCandidateMock = jest.fn();

jest.mock('../../../../src/application/services/candidateService', () => ({
  addCandidate: (...args: unknown[]) => addCandidateMock(...args),
}));

import { addCandidateController } from '../../../../src/presentation/controllers/candidateController';

describe('addCandidateController', () => {
  const createRes = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // HU-01 / CA-01: en éxito devuelve 201 con mensaje y datos del candidato.
  it('returns 201 with success message and data when service resolves', async () => {
    const req: any = { body: { email: 'ana@example.com' } };
    const res = createRes();
    const saved = { id: 1, email: 'ana@example.com' };
    addCandidateMock.mockResolvedValue(saved);

    await addCandidateController(req, res);

    expect(addCandidateMock).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Candidate added successfully',
      data: saved,
    });
  });

  // HU-01 / CA-02: en error de negocio devuelve 400 y el mensaje de error.
  it('returns 400 with the service error message for Error instances', async () => {
    const req: any = { body: {} };
    const res = createRes();
    addCandidateMock.mockRejectedValue(new Error('Invalid email'));

    await addCandidateController(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Error adding candidate',
      error: 'Invalid email',
    });
  });

  // HU-01 / CA-02 (caso límite): en error no tipado devuelve mensaje genérico.
  it('returns 400 with Unknown error for non-Error rejections', async () => {
    const req: any = { body: {} };
    const res = createRes();
    addCandidateMock.mockRejectedValue('unexpected');

    await addCandidateController(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Error adding candidate',
      error: 'Unknown error',
    });
  });
});
