import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { Log } from '../models/Log';

const userController = express.Router();

userController.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

userController.post('/', [
  body('name').isString(),
  body('email').isEmail(),
  body('role').isString()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, role } = req.body;
    const user = await User.create({ name, email, role });
    await Log.create({ userId: user.id, action: 'USER_CREATED', timestamp: new Date() });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

export default userController;
