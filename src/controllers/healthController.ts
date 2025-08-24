import express, { Request, Response } from 'express';

const healthController = express.Router();

healthController.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'UP' });
});

export default healthController;
