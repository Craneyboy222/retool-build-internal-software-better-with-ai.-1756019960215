import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult, body, param } from 'express-validator';
import { logger } from '../utils/logger';

// Database connection pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// Order service
class OrderService {
  /**
   * Get all orders for a user
   */
  async getOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const result = await pool.query('SELECT * FROM Orders WHERE userId = $1', [userId]);
      res.status(200).json(result.rows);
    } catch (err) {
      logger.error('Error fetching orders', err);
      res.status(500).json({ message: 'Failed to fetch orders' });
    }
  }

  /**
   * Create a new order
   */
  async createOrder(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { items, total } = req.body;
      const userId = req.user.id;
      const result = await pool.query(
        'INSERT INTO Orders (userId, items, total) VALUES ($1, $2, $3) RETURNING *',
        [userId, items, total]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      logger.error('Error creating order', err);
      res.status(500).json({ message: 'Failed to create order' });
    }
  }

  /**
   * Middleware for order validation
   */
  validate(method: string) {
    switch (method) {
      case 'createOrder': {
        return [
          body('items').isArray().withMessage('Items must be an array'),
          body('total').isNumeric().withMessage('Total must be a number')
        ];
      }
    }
  }
}

// Authentication middleware
function authenticateJWT(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['authorization'];
  if (!token) {
    return res.sendStatus(403);
  }

  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }

    req.user = user;
    next();
  });
}

// Export the order service
export const orderService = new OrderService();
export { authenticateJWT };