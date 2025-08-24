import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Connection } from '../models/Connection';
import { Log } from '../models/Log';

const categoryController = express.Router();

categoryController.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const connections = await Connection.findAll();
    res.json(connections);
  } catch (error) {
    next(error);
  }
});

categoryController.post('/', [
  body('userId').isInt(),
  body('type').isString(),
  body('details').isJSON()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { userId, type, details } = req.body;
    const connection = await Connection.create({ userId, type, details });
    await Log.create({ userId, action: 'CONNECTION_CREATED', timestamp: new Date() });
    res.status(201).json(connection);
  } catch (error) {
    next(error);
  }
});

export default categoryController;
