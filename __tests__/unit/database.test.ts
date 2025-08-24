import { getUserById, getProjectsByUserId } from '../services/database';
import { databaseConnection } from '../databaseConnection';

describe('Database Unit Tests', () => {
  beforeAll(() => {
    return databaseConnection.connect();
  });

  afterAll(() => {
    return databaseConnection.disconnect();
  });

  test('should fetch user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toEqual(expect.objectContaining({
      id: 1,
      name: expect.any(String),
      email: expect.any(String),
      role: expect.any(String)
    }));
  });

  test('should fetch projects by user ID', async () => {
    const projects = await getProjectsByUserId(1);
    expect(projects).toBeInstanceOf(Array);
    projects.forEach(project => {
      expect(project).toEqual(expect.objectContaining({
        userId: 1,
        name: expect.any(String),
        description: expect.any(String)
      }));
    });
  });
});