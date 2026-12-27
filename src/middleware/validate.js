const sendError = require('../utils/sendError');

function validate(validator, options) {
  return (req, res, next) => {
    const { body } = req;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendError(res, 400, 'Validation failed', {
        details: ['request body must be a JSON object'],
      });
    }
    const { errors, data } = validator(body, options);
    if (errors.length > 0) {
      return sendError(res, 400, 'Validation failed', { details: errors });
    }
    req.body = data;
    next();
  };
}

module.exports = validate;
