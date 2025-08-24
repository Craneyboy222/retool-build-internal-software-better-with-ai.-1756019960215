import { Pool } from 'pg';
import { Logger } from './loggerService';

const pool = new Pool();

export class ReviewService {
  static async getReviewsByProductId(productId: number) {
    try {
      const res = await pool.query('SELECT * FROM Reviews WHERE productId = $1', [productId]);
      return res.rows;
    } catch (error) {
      Logger.error('Error fetching reviews', error);
      throw new Error('Could not fetch reviews.');
    }
  }

  static async createReview(productId: number, userId: number, content: string, rating: number) {
    try {
      const res = await pool.query('INSERT INTO Reviews (productId, userId, content, rating) VALUES ($1, $2, $3, $4) RETURNING *', [productId, userId, content, rating]);
      return res.rows[0];
    } catch (error) {
      Logger.error('Error creating review', error);
      throw new Error('Could not create review.');
    }
  }

  // Additional review-related methods...
}