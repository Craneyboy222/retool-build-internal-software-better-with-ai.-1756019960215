import { getUserById, createUser } from '../services/user';
describe('User Service', () => {
  it('should return user by ID', () => {
    const user = getUserById(1);
    expect(user).toEqual(expect.objectContaining({ id: 1 }));
  });
  it('should create a new user', () => {
    const newUser = { name: 'John Doe', email: 'john@example.com', role: 'user' };
    const user = createUser(newUser);
    expect(user).toEqual(expect.objectContaining(newUser));
  });
});