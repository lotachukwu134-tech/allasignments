import Joi from "joi";

export const postValidationSchema = Joi.object({
  title: Joi.string().required().messages({
    "string.empty": "Title is required",
    "any.required": "Title is required"
  }),
  body: Joi.string().required().messages({
    "string.empty": "Body is required",
    "any.required": "Body is required"
  }),
  author: Joi.string().required().messages({
    "string.empty": "Author is required",
    "any.required": "Author is required"
  }),
  imageUrl: Joi.string().required().messages({
    "string.empty": "ImageUrl is required",
    "any.required": "ImageUrl is required"
  }),
  userId: Joi.string().required().messages({
    "string.empty": "UserId is required",
    "any.required": "UserId is required"
  })
});