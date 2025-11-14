const config = require('../config');

function notFoundHandler(_req, res, _next) {
  res.status(404).json({ message: 'Route not found' });
}

function errorHandler(err, _req, res, _next) {
  const status = err.response?.status || err.status || 500;
  const responsePayload = {
    message: err.response?.data?.message || err.message || 'Unexpected error',
  };

  if (err.response?.data && err.response.data !== responsePayload.message) {
    responsePayload.details = err.response.data;
  }

  if (config.env !== 'production' && err.stack) {
    responsePayload.debug = err.stack;
  }

  if (config.env !== 'test') {
    console.error('[kie.ai api error]', err.message);
  }

  res.status(status).json(responsePayload);
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
