import express from 'express';
import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/authMiddleware';
import { logAction } from '../middleware/logMiddleware';
import { getAdminDashboard, manageUsers, manageProjects, viewLogs } from '../controllers/adminController';

const router = express.Router();

// Middleware for error handling
const errorHandlingMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Middleware for validation
const validateRequest = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  };
};

// Admin Dashboard Route
router.get('/dashboard', verifyAdminToken, logAction('View Admin Dashboard'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const dashboardData = await getAdminDashboard();
    res.status(200).json(dashboardData);
  } catch (error) {
    next(error);
  }
});

// Manage Users Route
router.post('/users', 
  verifyAdminToken, 
  logAction('Manage Users'),
  validateRequest([
    body('name').isString(),
    body('email').isEmail(),
    body('role').isIn(['admin', 'editor', 'viewer'])
  ]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, role } = req.body;
      const result = await manageUsers(name, email, role);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
});

// Manage Projects Route
router.post('/projects', 
  verifyAdminToken, 
  logAction('Manage Projects'),
  validateRequest([
    body('name').isString(),
    body('description').isString()
  ]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, description } = req.body;
      const result = await manageProjects(name, description);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
});

// View Logs Route
router.get('/logs', verifyAdminToken, logAction('View Logs'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await viewLogs();
    res.status(200).json(logs);
  } catch (error) {
    next(error);
  }
});

// Apply error handling middleware
router.use(errorHandlingMiddleware);

export default router;
