import cds from '@sap/cds';

export default class HelloService extends cds.ApplicationService {
  async init() {
    this.on('greet', () => {
      return 'Hi there! 👋 Welcome to your Hello World CAP App!';
    });
    return super.init();
  }
}
