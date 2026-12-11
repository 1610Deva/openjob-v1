import ClientError from './client-error.js';

class NotFoundError extends ClientError {
  constructor(message = 'Resource not found') {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

export default NotFoundError;