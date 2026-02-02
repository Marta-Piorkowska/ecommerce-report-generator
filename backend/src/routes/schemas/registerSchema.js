import Joi from 'joi';

export const registerSchema = Joi.object({
   userName: Joi.string().alphanum().min(3).max(30).required(),
   password: Joi.string().required(),
   repeat_password: Joi.any().valid(Joi.ref('password')).required().messages({
      'any.only': 'Passwords must match'
   }),
   isStoreNew: Joi.boolean().required(),
   storeName: Joi.string().required(),
   store_id: Joi.when('isStoreNew', {
      is: false,
      then: Joi.number().integer().positive().required(),
      otherwise: Joi.required(false),
   }),
});
