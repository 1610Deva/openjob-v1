import TokenManager from "../security/token-manager.js";
import AuthenticationError from "../exceptions/authentication-error.js";

const authenticateToken = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return next(new AuthenticationError("Access token is required"));
  }

  const match = authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return next(new AuthenticationError("Invalid authorization header"));
  }

  try {
    const token = match[1];

    const payload = TokenManager.verifyAccessToken(token);

    req.user = {
      id: payload.id,
    };

    return next();
  } catch (error) {
    return next(error);
  }
};

export default authenticateToken;
