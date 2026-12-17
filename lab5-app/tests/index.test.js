const request = require('supertest');
const app = require('../index');
 
describe('API Endpoints', () => {
  it('GET / should respond with "Hello DevSecOps World!!"', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello DevSecOps World!!');
  });
 
  it('GET /safe-api should escape HTML', async () => {
    const response = await request(app).get('/safe-api?data=<script>alert(1)</script>');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Data received safely: &lt;script&gt;alert(1)&lt;&#x2F;script&gt;');
  });
 
  it('GET /safe-api without data should return empty text', async () => {
    const response = await request(app).get('/safe-api');
    expect(response.text).toBe('Data received safely: ');
  });
 
  it('GET /unsafe-api should be gone', async () => {
    const response = await request(app).get('/unsafe-api?data=1');
    expect(response.statusCode).toBe(404);
  });
 
  it('does not send the X-Powered-By header', async () => {
    const response = await request(app).get('/');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });
 
  it('start() listens and warns when APP_SECRET is missing', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    for (const secret of [undefined, 'test']) {
      if (secret) process.env.APP_SECRET = secret; else delete process.env.APP_SECRET;
      const server = app.start(0);
      await new Promise((resolve) => server.on('listening', resolve));
      await new Promise((resolve) => server.close(resolve));
    }
    expect(warn).toHaveBeenCalledTimes(1);
    log.mockRestore();
    warn.mockRestore();
  });
});
