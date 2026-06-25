/**
 * Validation Middleware following taskcafe patterns
 */

const { ValidationError } = require('../utils/errorHandler');
const { validate: validateData } = require('../utils/validators');

/**
 * Create a validation middleware for request body/query/params
 * @param {Object} schema - Validation schema
 * @param {string} source - 'body', 'query', or 'params'
 */
const createValidator = (schema, source = 'body') => {
  return (req, res, next) => {
    const data = req[source];
    const { isValid, errors } = validateData(data, schema);

    if (!isValid) {
      return next(new ValidationError('Validation failed', errors));
    }

    next();
  };
};

module.exports = {
  createValidator,
};
