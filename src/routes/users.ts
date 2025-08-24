import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { verifyToken } from '../middleware/auth';
import { logAction } from '../middleware/logger';

const router = express.Router();
const pool = new Pool();

// TypeScript interfaces
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Get all users (Admin only)
router.get('/', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user as User;
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const result = await pool.query('SELECT id, name, email, role FROM Users');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// Get user by ID
router.get('/:id', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT id, name, email, role FROM Users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/',
  verifyToken,
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('role').isIn(['user', 'admin']),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { name, email, role } = req.body;
      const result = await pool.query(
        'INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING id',
        [name, email, role]
      );
      res.status(201).json({ id: result.rows[0].id });
    } catch (error) {
      next(error);
    }
  }
);

// Update user
router.put('/:id',
  verifyToken,
  body('name').optional().isString().notEmpty(),
  body('email').optional().isEmail(),
  body('role').optional().isIn(['user', 'admin']),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { id } = req.params;
      const { name, email, role } = req.body;
      const result = await pool.query(
        'UPDATE Users SET name = COALESCE($1, name), email = COALESCE($2, email), role = COALESCE($3, role) WHERE id = $4 RETURNING id',
        [name, email, role, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json({ id: result.rows[0].id });
    } catch (error) {
      next(error);
    }
  }
);

// Delete user
router.delete('/:id', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM Users WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Log actions
router.use(logAction);

// Error handler
router.use(errorHandler);

export default router;
