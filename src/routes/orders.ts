import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { OrderService } from '../services/OrderService';
import { LoggerService } from '../services/LoggerService';

const router = express.Router();

// Middleware for authentication
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Middleware for role-based access control
const authorizeRoles = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};

// Validation middlewares
const validateOrder = [
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
];

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to create a new order
router.post('/orders', authenticateJWT, authorizeRoles(['user', 'admin']), validateOrder, handleErrors, async (req: Request, res: Response) => {
  try {
    const { productId, quantity } = req.body;
    const order = await OrderService.createOrder(req.user.id, productId, quantity);
    LoggerService.log('Order created', req.user.id, order.id);
    res.status(201).json(order);
  } catch (error) {
    LoggerService.log('Order creation failed', req.user.id, error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to get order by ID
router.get('/orders/:orderId', authenticateJWT, authorizeRoles(['user', 'admin']), param('orderId').isInt(), handleErrors, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId, 10);
    const order = await OrderService.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    LoggerService.log('Order retrieved', req.user.id, orderId);
    res.json(order);
  } catch (error) {
    LoggerService.log('Order retrieval failed', req.user.id, error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to update an order
router.put('/orders/:orderId', authenticateJWT, authorizeRoles(['admin']), param('orderId').isInt(), validateOrder, handleErrors, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId, 10);
    const { productId, quantity } = req.body;
    const updatedOrder = await OrderService.updateOrder(orderId, productId, quantity);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    LoggerService.log('Order updated', req.user.id, orderId);
    res.json(updatedOrder);
  } catch (error) {
    LoggerService.log('Order update failed', req.user.id, error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to delete an order
router.delete('/orders/:orderId', authenticateJWT, authorizeRoles(['admin']), param('orderId').isInt(), handleErrors, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId, 10);
    const success = await OrderService.deleteOrder(orderId);
    if (!success) {
      return res.status(404).json({ message: 'Order not found' });
    }
    LoggerService.log('Order deleted', req.user.id, orderId);
    res.status(204).send();
  } catch (error) {
    LoggerService.log('Order deletion failed', req.user.id, error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
