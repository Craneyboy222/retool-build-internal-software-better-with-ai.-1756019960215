import { databaseService } from './DatabaseService';

class SeedingService {
  public async seed(): Promise<void> {
    try {
      await databaseService.query(`INSERT INTO Users (name, email, role) VALUES ('Admin', 'admin@example.com', 'admin')`);
      console.log('Database seeding completed.');
    } catch (error) {
      console.error('Database seeding failed:', error);
      throw new Error('Seeding failed');
    }
  }
}

export const seedingService = new SeedingService();