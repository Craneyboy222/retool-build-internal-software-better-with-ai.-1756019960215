import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Template } from '../models/Template';
import { Log } from '../models/Log';

const reviewController = express.Router();

reviewController.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const templates = await Template.findAll();
    res.json(templates);
  } catch (error) {
    next(error);
  }
});

reviewController.post('/', [
  body('userId').isInt(),
  body('name').isString(),
  body('content').isString()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { userId, name, content } = req.body;
    const template = await Template.create({ userId, name, content });
    await Log.create({ userId, action: 'TEMPLATE_CREATED', timestamp: new Date() });
    res.status(201).json(template);
  } catch (error) {
    next(error);
  }
});

export default reviewController;
