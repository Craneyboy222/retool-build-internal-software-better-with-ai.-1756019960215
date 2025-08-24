import { Request, Response, NextFunction } from 'express';
import { Users } from '../models';

// Middleware for role-based access control
export const roleBasedAccess = (requiredRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await Users.findById(req.userId);
      if (!user || !requiredRoles.includes(user.role)) {
        return res.status(403).json({ error: 'Access denied' });
      }
      next();
    } catch (error) {
      console.error('AdminService: Error in role-based access control', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
};

// Admin actions
export const listAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await Users.findAll();
    res.json(users);
  } catch (error) {
    console.error('AdminService: Error listing users', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};