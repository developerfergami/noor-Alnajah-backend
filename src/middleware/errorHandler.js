import ApiResponse from '../utils/ApiResponse.js';

const globalErrorHandler = (err, req, res, next) => {
  console.error('🔥 GLOBAL ERROR:', {
    message: err.message,
    status: err.status,
    statusCode: err.statusCode,
    path: req.originalUrl,
    method: req.method,
  });

  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  console.log(err);

  if (err.name === 'CastError') {
    const message = `Invalid ${err.path}: ${err.value}.`;
    return ApiResponse.error(res, message, 400);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = Object.values(err.keyValue)[0];
    const message = `Duplicate field value: "${value}". This ${field} is already in use.`;
    return ApiResponse.error(res, message, 400);
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(el => el.message);
    const message = `Invalid input data: ${errors.join('. ')}`;
    return ApiResponse.error(res, message, 400);
  }

  if (err.name === 'JsonWebTokenError') {
    return ApiResponse.error(res, 'Invalid token. Please log in again.', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return ApiResponse.error(
      res,
      'Your session has expired. Please refresh your token.',
      401
    );
  }

  const message = err.message || 'An unexpected error occurred on the server.';

  const errorDetails =
    process.env.NODE_ENV === 'development' ? { stack: err.stack } : null;

  return ApiResponse.error(res, message, err.statusCode, errorDetails);
};

export default globalErrorHandler;
