const Joi = require('joi');

const problemSchema = Joi.object({
  title: Joi.string().required(),
  slug: Joi.string().required(),
  difficulty: Joi.string().valid('Easy', 'Medium', 'Hard').required(),
  description: Joi.string().required(),
  exampleInput: Joi.string().allow('', null),
  exampleOutput: Joi.string().allow('', null),
  tags: Joi.array().items(Joi.string()).default([]),
});

module.exports = { problemSchema };
