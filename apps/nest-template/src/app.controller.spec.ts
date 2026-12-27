import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('appController', () => {
  it('returns the greeting from AppService', () => {
    const controller = new AppController(new AppService());
    expect(controller.getHello()).toBe('Hello World!');
  });
});
