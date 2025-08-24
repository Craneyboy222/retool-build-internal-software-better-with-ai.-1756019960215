import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findById(id: number): Promise<Review | null> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM reviews WHERE id = $1',
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding review by id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [review.userId, review.productId, review.rating, review.comment]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database query failed');
    }
  }
}