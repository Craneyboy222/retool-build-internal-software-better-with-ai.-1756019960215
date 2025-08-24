import { Pool } from 'pg';
import { Product } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<Product> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async findById(id: number): Promise<Product | null> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM products WHERE id = $1',
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding product by id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const result = await this.pool.query(
        'INSERT INTO products (name, description) VALUES ($1, $2) RETURNING *',
        [product.name, product.description]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Database query failed');
    }
  }
}