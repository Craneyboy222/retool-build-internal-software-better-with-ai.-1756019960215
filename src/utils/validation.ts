import Joi from 'joi';

export const validateUser = (userData) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid('admin', 'user', 'manager').required()
  });
  return schema.validate(userData);
};

export const validateProject = (projectData) => {
  const schema = Joi.object({
    userId: Joi.number().integer().required(),
    name: Joi.string().min(3).max(50).required(),
    description: Joi.string().max(200)
  });
  return schema.validate(projectData);
};