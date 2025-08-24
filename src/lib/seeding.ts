import { seedDatabase } from '../utils/seeding';

export const runSeedFiles = async (seedFiles: string[]) => {
  for (const seedFile of seedFiles) {
    try {
      await seedDatabase(seedFile);
    } catch (error) {
      console.error(`Failed to run seed file ${seedFile}:`, error);
    }
  }
};