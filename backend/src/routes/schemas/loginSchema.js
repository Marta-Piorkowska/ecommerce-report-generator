import Joi from 'joi';

export const loginSchema = Joi.object({
   userName: Joi.string().alphanum().required(),
   password: Joi.string().required(),
});