import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

// Database pool setup
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// TypeScript types
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Project {
  id: string;
  userId: string;
  name: string;
  description: string;
}

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// ProductService class
class ProductService {
  // Authenticate user
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = result.rows[0] as User;
      if (!user || password !== 'password') { // This should be replaced with a secure password check
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (error) {
      next(error);
    }
  }

  // Get projects
  async getProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const result = await pool.query('SELECT * FROM Projects WHERE userId = $1', [userId]);
      res.json(result.rows);
    } catch (error) {
      next(error);
    }
  }

  // Create project
  async createProject(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const userId = req.user.id;
      const { name, description } = req.body;
      const id = uuidv4();
      await pool.query(
        'INSERT INTO Projects (id, userId, name, description) VALUES ($1, $2, $3, $4)',
        [id, userId, name, description]
      );
      res.status(201).json({ id, userId, name, description });
    } catch (error) {
      next(error);
    }
  }

  // Error handler middleware
  errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    console.error(err.stack);
    res.status(500).json({ error: 'An internal server error occurred' });
  }
}

export default new ProductService();
