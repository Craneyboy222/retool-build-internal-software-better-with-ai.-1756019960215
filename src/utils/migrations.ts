import { query } from './database';

export const runMigration = async (migrationFile: string) => {
  try {
    console.log(`Running migration: ${migrationFile}`);
    const sql = require('fs').readFileSync(migrationFile, 'utf8');
    await query(sql);
    console.log(`Migration ${migrationFile} completed successfully.`);
  } catch (err) {
    console.error(`Error running migration ${migrationFile}:`, err);
    throw err;
  }
};