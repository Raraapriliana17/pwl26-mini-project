const Joi = require('joi');

const createBookSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  isbn: Joi.string().trim().min(5).max(30).required(),
  author: Joi.string().trim().min(2).max(120).required(),
  price: Joi.number().integer().min(0).required(),
  stock: Joi.number().integer().min(0).required(),
  published_at: Joi.date().iso().required(),
  categoryId: Joi.number().integer().positive().required(),
});

const updateBookSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  isbn: Joi.string().trim().min(5).max(30).required(),
  author: Joi.string().trim().min(2).max(120).required(),
  price: Joi.number().integer().min(0).required(),
  stock: Joi.number().integer().min(0).required(),
  published_at: Joi.date().iso().required(),
  categoryId: Joi.number().integer().positive().required(),
});

module.exports = {
  createBookSchema,
  updateBookSchema,
};
