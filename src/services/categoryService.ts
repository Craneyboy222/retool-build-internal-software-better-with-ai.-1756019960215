import { Pool } from 'pg';
import { Logger } from './loggerService';

const pool = new Pool();

export class CategoryService {
  static async getCategories() {
    try {
      const res = await pool.query('SELECT * FROM Categories');
      return res.rows;
    } catch (error) {
      Logger.error('Error fetching categories', error);
      throw new Error('Could not fetch categories.');
    }
  }

  static async createCategory(name: string) {
    try {
      const res = await pool.query('INSERT INTO Categories (name) VALUES ($1) RETURNING *', [name]);
      return res.rows[0];
    } catch (error) {
      Logger.error('Error creating category', error);
      throw new Error('Could not create category.');
    }
  }

  // Additional category-related methods...
}