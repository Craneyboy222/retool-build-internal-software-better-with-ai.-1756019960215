import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async findById(id: number): Promise<Category | null> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM categories WHERE id = $1',
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding category by id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name) VALUES ($1) RETURNING *',
        [category.name]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database query failed');
    }
  }
}