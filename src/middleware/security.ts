import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import { sanitizeInput } from '../utils/security';

export const securityMiddleware = [
  helmet(),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = sanitizeInput(req.body);
    next();
  }
];