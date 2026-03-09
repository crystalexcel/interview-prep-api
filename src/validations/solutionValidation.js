const Joi = require('joi');

const solutionSchema = Joi.object({
  problemId: Joi.number().integer().required(),
  code: Joi.string().required(),
  language: Joi.string().required(),
  notes: Joi.string().allow('', null),
});

module.exports = { solutionSchema };
