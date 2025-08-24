import express, { Request, Response, NextFunction } from 'express';
import { Log } from '../models/Log';

const adminController = express.Router();

adminController.get('/logs', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await Log.findAll();
    res.json(logs);
  } catch (error) {
    next(error);
  }
});

export default adminController;
