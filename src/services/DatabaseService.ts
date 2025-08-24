import { Pool } from 'pg';
import { databaseConfig } from '../config';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Database query error', err.stack);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export const databaseService = new DatabaseService();