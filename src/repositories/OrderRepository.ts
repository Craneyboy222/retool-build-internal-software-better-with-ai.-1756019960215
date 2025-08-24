import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findById(id: number): Promise<Order | null> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM orders WHERE id = $1',
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding order by id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
        [order.userId, order.productId, order.quantity]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database query failed');
    }
  }
}