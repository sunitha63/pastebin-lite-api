import { Test, TestingModule } from '@nestjs/testing';
import { PasteServiceController } from './paste-service.controller';
import { PasteServiceService } from './paste-service.service';

describe('PasteServiceController', () => {
  let pasteServiceController: PasteServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PasteServiceController],
      providers: [PasteServiceService],
    }).compile();

    pasteServiceController = app.get<PasteServiceController>(
      PasteServiceController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(pasteServiceController.getHello()).toBe('Hello World!');
    });
  });
});
