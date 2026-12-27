function sendError(res, status, message, extra = {}) {
  res.status(status).json({ error: { status, message, ...extra } });
}

module.exports = sendError;
