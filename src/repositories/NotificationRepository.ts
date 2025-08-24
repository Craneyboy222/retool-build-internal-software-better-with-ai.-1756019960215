import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findById(id: number): Promise<Notification | null> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM notifications WHERE id = $1',
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding notification by id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, content, type) VALUES ($1, $2, $3) RETURNING *',
        [notification.userId, notification.content, notification.type]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database query failed');
    }
  }
}