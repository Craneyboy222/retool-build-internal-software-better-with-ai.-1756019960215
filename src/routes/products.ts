import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { body, param, validationResult } from 'express-validator';
import { Product, User } from '../models'; // Assuming Sequelize models
import { authenticateJWT, authorizeRoles } from '../middleware/authMiddleware';
import { logAction } from '../middleware/logMiddleware';

const router = express.Router();

// Middleware to validate request body
const validateProduct = [
  body('name').isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string')
];

// Middleware to check validation results
const checkValidationResult = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products
router.get('/', authenticateJWT, authorizeRoles(['admin', 'user']), async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products
router.post('/', authenticateJWT, authorizeRoles(['admin']), validateProduct, checkValidationResult, logAction('create_product'), async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    const newProduct = await Product.create({ name, description });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id
router.get('/:id', authenticateJWT, authorizeRoles(['admin', 'user']), param('id').isInt(), checkValidationResult, async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id
router.put('/:id', authenticateJWT, authorizeRoles(['admin']), param('id').isInt(), validateProduct, checkValidationResult, logAction('update_product'), async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const { name, description } = req.body;
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.update({ name, description });
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/products/:id
router.delete('/:id', authenticateJWT, authorizeRoles(['admin']), param('id').isInt(), checkValidationResult, logAction('delete_product'), async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
