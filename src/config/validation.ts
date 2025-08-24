/* Validation rules */
import Joi from 'joi';

export const userValidationSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  role: Joi.string().valid('admin', 'user').required()
});

export const projectValidationSchema = Joi.object({
  userId: Joi.string().uuid().required(),
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500)
});