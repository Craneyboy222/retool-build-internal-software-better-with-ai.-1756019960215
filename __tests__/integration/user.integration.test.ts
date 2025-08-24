import request from 'supertest';
import app from '../app';
describe('User Integration', () => {
  it('should return user details', async () => {
    const res = await request(app)
      .get('/api/users/1')
      .set('Authorization', 'Bearer token');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 1);
  });
});