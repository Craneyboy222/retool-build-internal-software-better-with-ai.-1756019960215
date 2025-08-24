import { authenticateUser, authorizeUser } from '../services/auth';
import { Users } from '../models';
describe('Authentication Service', () => {
  it('should authenticate valid user', () => {
    const user = { email: 'test@example.com', password: 'password123' };
    const result = authenticateUser(user.email, user.password);
    expect(result).toBe(true);
  });
  it('should not authenticate invalid user', () => {
    const user = { email: 'invalid@example.com', password: 'password123' };
    const result = authenticateUser(user.email, user.password);
    expect(result).toBe(false);
  });
  it('should authorize user with correct role', () => {
    const user = Users.findById(1);
    const result = authorizeUser(user, 'admin');
    expect(result).toBe(true);
  });
});