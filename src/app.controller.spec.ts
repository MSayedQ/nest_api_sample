import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  // this is the test suite for the app controller
  let appController: AppController;
  let appService: AppService;

  beforeEach(async () => {
    // this is the beforeEach hook
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController); // get the app controller
    appService = app.get<AppService>(AppService); // get the app service
  });

  describe('root', () => {
    // this is the test suite for the root route
    it('should return "Hello World!"', () => {
      // this is the test case for the root route
      expect(appController.getHello()).toBe('Hello World!'); // expect the hello world message to be "Hello World!"
    });
  });

  describe('greeting', () => {
    // this is the test suite for the greeting route
    it('should return "Hello, MSayedQ Qazizada!"', () => {
      // this is the test case for the greeting route
      expect(appController.getGreeting('MSayedQ', 'Qazizadah')).toBe(
        'Hello, MSayedQ Qazizadah!',
      ); // expect the greeting message to be "Hello, MSayedQ!"
    });
  });
});
