/**
 * Error Handling Middleware inspired by taskcafe
 * Catches all errors and formats them consistently
 */

const { AppError, formatErrorResponse } = require('../utils/errorHandler');

/**
 * Main error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', {
    message: err.message,
    statusCode: err.statusCode || 500,
    code: err.errorCode || 'INTERNAL_ERROR',
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString(),
  });

  const statusCode = err.statusCode || 500;
  const response = formatErrorResponse(err);
  
  res.status(statusCode).json(response);
};

/**
 * Async error wrapper - wraps async route handlers to catch errors
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * 404 handler - converts undefined routes to proper errors
 */
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      code: 'NOT_FOUND',
      statusCode: 404,
      path: req.path,
    },
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  errorHandler,
  asyncHandler,
  notFoundHandler,
};
