import ClientError from '../exceptions/client-error.js';
import response from '../utils/response.js';

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  // Handle custom client errors
  if (error instanceof ClientError) {
    return response(
      res,
      error.statusCode,
      error.message,
    );
  }

  // Handle malformed JSON payload
  if (error.type === 'entity.parse.failed') {
    return response(res, 400, 'Invalid JSON payload');
  }

  // Handle oversized request payload
  if (error.type === 'entity.too.large') {
    return response(res, 413, 'Request payload too large');
  }

  // Handle unexpected server errors
  console.error(`${error.name}: ${error.message}`);

  return response(
    res,
    500,
    'Internal server error',
  );
};

export default errorHandler;