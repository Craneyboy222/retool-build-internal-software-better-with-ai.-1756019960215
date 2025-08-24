import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      console.error(`Error fetching all records from ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async findById(id: number): Promise<T | null> {
    try {
      const result = await this.pool.query(
        `SELECT * FROM ${this.tableName} WHERE id = $1`,
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error finding record by id in ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      await this.pool.query(
        `DELETE FROM ${this.tableName} WHERE id = $1`,
        [id]
      );
    } catch (error) {
      console.error(`Error deleting record by id in ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }
}