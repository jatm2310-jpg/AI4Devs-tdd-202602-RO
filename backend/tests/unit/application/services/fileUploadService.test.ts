type MockBehavior = (req: any, res: any, cb: (err?: any) => void) => void;

let currentUploaderBehavior: MockBehavior = (req, _res, cb) => cb();

class MockMulterError extends Error {}

const multerMock: any = jest.fn(() => ({
  single: jest.fn(() => (req: any, res: any, cb: (err?: any) => void) => {
    currentUploaderBehavior(req, res, cb);
  }),
}));

multerMock.diskStorage = jest.fn(() => ({}));
multerMock.MulterError = MockMulterError;

jest.mock('multer', () => ({
  __esModule: true,
  default: multerMock,
}));

import { uploadFile } from '../../../../src/application/services/fileUploadService';

describe('uploadFile', () => {
  const createRes = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    currentUploaderBehavior = (req, _res, cb) => cb();
  });

  // HU-02 / CA-03: error propio de Multer devuelve 500 y mensaje.
  it('returns 500 when multer raises MulterError', () => {
    const req: any = {};
    const res = createRes();

    currentUploaderBehavior = (_req, _res, cb) => cb(new MockMulterError('LIMIT_FILE_SIZE'));

    uploadFile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'LIMIT_FILE_SIZE' });
  });

  // HU-02 / CA-03: error genérico de subida devuelve 500 y mensaje.
  it('returns 500 when uploader callback receives a generic error', () => {
    const req: any = {};
    const res = createRes();

    currentUploaderBehavior = (_req, _res, cb) => cb(new Error('I/O error'));

    uploadFile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'I/O error' });
  });

  // HU-02 / CA-01 + CA-02: si no hay req.file (filtro rechazado), devuelve 400.
  it('returns 400 when no file is attached after filtering', () => {
    const req: any = { file: undefined };
    const res = createRes();

    currentUploaderBehavior = (_req, _res, cb) => cb();

    uploadFile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Invalid file type, only PDF and DOCX are allowed!',
    });
  });

  // HU-02 / CA-04: en éxito devuelve filePath y fileType.
  it('returns 200 with filePath and fileType when upload succeeds', () => {
    const req: any = {
      file: {
        path: 'uploads/cv.pdf',
        mimetype: 'application/pdf',
      },
    };
    const res = createRes();

    currentUploaderBehavior = (_req, _res, cb) => cb();

    uploadFile(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      filePath: 'uploads/cv.pdf',
      fileType: 'application/pdf',
    });
  });
});
