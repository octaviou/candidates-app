import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BadRequestException } from '@nestjs/common';

describe('AppController', () => {
  let appController: AppController;
  let appService: AppService;

  const mockAppService = {
    getCandidates: jest.fn().mockReturnValue({
      candidates: [
        { id: 1, name: 'Carlos', surname: 'Mestre', seniority: 'senior', availability: true },
        { id: 2, name: 'Octavio', surname: 'Imazio', seniority: 'senior', availability: true },
        { id: 3, name: 'Juan', surname: 'Perez', seniority: 'senior', availability: true },
      ],
      total: 3,
    }),
    processCandidate: jest.fn().mockImplementation((file, name, surname) => ({
      name: name,
      surname: surname,
      seniority: 'senior',
      years: 5,
      availability: true
    })),
  } as Partial<AppService>;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        { provide: AppService, useValue: mockAppService },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);
  });

  it('getCandidates should return candidates from service', () => {
    const result = appController.getCandidates();
    expect(result.candidates).toHaveLength(3);
    expect(result.total).toBe(3);
    expect(appService.getCandidates).toHaveBeenCalled();
  });

  describe('candidateUpload', () => {

    it('should call service and return response for valid xls file', () => {
      const fakeFile: any = { originalname: 'data.xls', mimetype: 'application/vnd.ms-excel' };
      const body = { name: 'Juan', surname: 'Sena' };
      const response = appController.candidateUpload(fakeFile, body);
      expect(appService.processCandidate).toHaveBeenCalledWith(fakeFile, body.name, body.surname);
      expect(response.name).toBe('Juan');
      expect(response.surname).toBe('Sena');
      expect(response.seniority).toBe('senior');
      expect(response.years).toBe(5);
      expect(response.availability).toBe(true);
    });
  });
});
