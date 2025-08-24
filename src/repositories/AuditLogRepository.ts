import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async findByUserId(userId: number): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query(
        'SELECT * FROM audit_logs WHERE user_id = $1',
        [userId]
      );
      return result.rows;
    } catch (error) {
      console.error('Error finding audit logs by user id:', error);
      throw new Error('Database query failed');
    }
  }

  async create(log: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (user_id, action, timestamp) VALUES ($1, $2, $3) RETURNING *',
        [log.userId, log.action, log.timestamp]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Database query failed');
    }
  }
}