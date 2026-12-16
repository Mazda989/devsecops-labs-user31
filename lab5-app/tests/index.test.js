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
 
it('GET /unsafe-api should be gone', async () => {
    const response = await request(app).get('/unsafe-api?data=1');
    expect(response.statusCode).toBe(404);
});
});
