import request from 'supertest';
import app from '../app';

describe('Database Integration Tests', () => {
  test('GET /api/projects should return projects', async () => {
    const response = await request(app)
      .get('/api/projects')
      .set('Authorization', 'Bearer VALID_JWT_TOKEN');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    expect(response.body[0]).toHaveProperty('name');
  });

  test('POST /api/projects should create a project', async () => {
    const response = await request(app)
      .post('/api/projects')
      .send({ name: 'New Project', description: 'Project Description' })
      .set('Authorization', 'Bearer VALID_JWT_TOKEN');
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('New Project');
  });
});