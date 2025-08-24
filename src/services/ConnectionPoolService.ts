import { Pool } from 'pg';
import { databaseConfig } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  public getPool(): Pool {
    return this.pool;
  }

  public async closePool(): Promise<void> {
    await this.pool.end();
  }
}

export const connectionPoolService = new ConnectionPoolService();