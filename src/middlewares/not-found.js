import NotFoundError from '../exceptions/not-found-error.js';

const notFoundHandler = (req, res, next) => {
  return next(new NotFoundError('Endpoint not found'));
};

export default notFoundHandler;