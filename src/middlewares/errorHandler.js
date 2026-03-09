function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  console.error(err);
  res.status(status).json({ message });
}

module.exports = errorHandler;
