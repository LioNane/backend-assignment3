function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Route not found'
  });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  console.error(err.message);

  const status = err.status === 400 ? 400 : 500;
  res.status(status).json({
    error: status === 400 ? 'Invalid request' : 'Internal server error'
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};