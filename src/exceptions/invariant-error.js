import ClientError from './client-error.js';

class InvariantError extends ClientError {
  constructor(message = 'Invalid request') {
    super(message, 400);
    this.name = 'InvariantError';
  }
}

export default InvariantError;