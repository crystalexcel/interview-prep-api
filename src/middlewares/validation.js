function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: error.details.map((item) => item.message).join(', '),
      });
    }
    next();
  };
}

module.exports = validate;
