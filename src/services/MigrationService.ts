import { databaseService } from './DatabaseService';
import { migrations } from '../lib/migrations';

class MigrationService {
  public async runMigrations(): Promise<void> {
    for (const migration of migrations) {
      try {
        await databaseService.query(migration.up);
        console.log(`Migration ${migration.name} applied successfully.`);
      } catch (error) {
        console.error(`Failed to apply migration ${migration.name}:`, error);
        throw new Error(`Migration failed: ${migration.name}`);
      }
    }
  }
}

export const migrationService = new MigrationService();