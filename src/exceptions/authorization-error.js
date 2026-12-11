import ClientError from './client-error.js';

class AuthorizationError extends ClientError {
  constructor(message = 'Forbidden') {
    super(message, 403);
    this.name = 'AuthorizationError';
  }
}

export default AuthorizationError;