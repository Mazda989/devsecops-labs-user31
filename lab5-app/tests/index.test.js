const request = require('supertest');
const app = require('../index');

describe('API Endpoints', () => {
  it('GET / should respond with "Hello DevSecOps World!!"', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello DevSecOps World!!');
  });
});
