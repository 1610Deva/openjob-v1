import Joi from 'joi';

export const userPayloadSchema = Joi.object({
  name: Joi.string()
    .trim()
    .required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(8)
    .max(72, 'utf8')
    .required(),

  role: Joi.string()
    .valid('user')
    .default('user'),
});