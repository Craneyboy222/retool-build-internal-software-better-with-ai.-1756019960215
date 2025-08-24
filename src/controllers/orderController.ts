import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Tool } from '../models/Tool';
import { Log } from '../models/Log';

const orderController = express.Router();

orderController.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tools = await Tool.findAll();
    res.json(tools);
  } catch (error) {
    next(error);
  }
});

orderController.post('/', [
  body('projectId').isInt(),
  body('name').isString(),
  body('type').isString(),
  body('configuration').isJSON()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { projectId, name, type, configuration } = req.body;
    const tool = await Tool.create({ projectId, name, type, configuration });
    await Log.create({ userId: req.user.id, action: 'TOOL_CREATED', timestamp: new Date() });
    res.status(201).json(tool);
  } catch (error) {
    next(error);
  }
});

export default orderController;
