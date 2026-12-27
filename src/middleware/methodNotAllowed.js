const sendError = require('../utils/sendError');

function methodNotAllowed(allow) {
  return (req, res) => {
    res.set('Allow', allow);
    sendError(res, 405, 'Method not allowed');
  };
}

module.exports = methodNotAllowed;
