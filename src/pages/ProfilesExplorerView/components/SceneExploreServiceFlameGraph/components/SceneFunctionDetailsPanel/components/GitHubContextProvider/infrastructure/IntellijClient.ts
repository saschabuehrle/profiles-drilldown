import { HttpClient } from '@shared/infrastructure/http/HttpClient';

class IntellijClient extends HttpClient {
  constructor() {
    super('http://localhost:3737', {});
  }

  // todo(korniltsev): security
  async fetchFile(file: string, functionName: string, serviceName: string): Promise<string> {
    const url = `/api/v1/src?file.path=${encodeURIComponent(file)}&service.name=${encodeURIComponent(
      serviceName
    )}&function.name=${encodeURIComponent(functionName)}`;
    const response = await this.fetch(url, {
      method: 'GET',
    });

    return await response.text();
  }
}

export const intellijClient = new IntellijClient();
