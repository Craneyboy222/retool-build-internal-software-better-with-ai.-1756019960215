import { Request, Response, NextFunction } from 'express';

export const rbacMiddleware = (permissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userPermissions = req.user.permissions || [];
    const hasPermission = permissions.every(permission => userPermissions.includes(permission));
    if (!hasPermission) {
      return res.status(403).send('Forbidden');
    }
    next();
  };
};