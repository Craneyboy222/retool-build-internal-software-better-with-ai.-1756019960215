import request from 'supertest';
import app from '../app';
describe('Authentication Integration', () => {
  it('should authenticate and return JWT', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});