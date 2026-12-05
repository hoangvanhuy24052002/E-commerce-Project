// middleware/errorMiddleware.js

// Any request that didn't match a route ends up here
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found: ${req.originalUrl}`));
};

// Turns thrown errors into a JSON response with the right status code
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let { message } = err;

  // Invalid MongoDB ObjectId, e.g. /api/products/abc
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }
  // Duplicate key, e.g. registering an email that already exists
  if (err.code === 11000) {
    statusCode = 400;
    message = 'That value is already in use';
  }
  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = { notFound, errorHandler };
