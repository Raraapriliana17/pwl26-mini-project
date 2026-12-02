const Joi = require('joi');

const createLoanSchema = Joi.object({
  borrower_name: Joi.string().trim().min(2).max(120).required(),
  quantity: Joi.number().integer().min(1).required(),
  bookId: Joi.number().integer().positive().required(),
});

module.exports = { createLoanSchema };
