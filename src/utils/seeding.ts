import { query } from './database';

export const seedDatabase = async (seedFile: string) => {
  try {
    console.log(`Running seed: ${seedFile}`);
    const sql = require('fs').readFileSync(seedFile, 'utf8');
    await query(sql);
    console.log(`Seed ${seedFile} completed successfully.`);
  } catch (err) {
    console.error(`Error running seed ${seedFile}:`, err);
    throw err;
  }
};