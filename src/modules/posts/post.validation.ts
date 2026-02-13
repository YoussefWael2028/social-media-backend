import Joi from 'joi';

export const createPostSchema = Joi.object({
  content: Joi.string().min(1).required()
});
