import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Project } from '../models/Project';
import { Log } from '../models/Log';

const productController = express.Router();

productController.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

productController.post('/', [
  body('userId').isInt(),
  body('name').isString(),
  body('description').isString()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { userId, name, description } = req.body;
    const project = await Project.create({ userId, name, description });
    await Log.create({ userId, action: 'PROJECT_CREATED', timestamp: new Date() });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

export default productController;
