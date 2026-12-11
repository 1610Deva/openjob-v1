import "dotenv/config";

import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

import AuthenticationError from "../exceptions/authentication-error.js";
import InvariantError from "../exceptions/invariant-error.js";

const accessTokenKey = process.env.ACCESS_TOKEN_KEY;
const refreshTokenKey = process.env.REFRESH_TOKEN_KEY;

const accessTokenAge = Number(process.env.ACCESS_TOKEN_AGE || 10800);

const refreshTokenAge = Number(process.env.REFRESH_TOKEN_AGE || 604800);

if (!accessTokenKey || !refreshTokenKey) {
  throw new Error("JWT secret keys are not configured");
}

if (accessTokenKey === refreshTokenKey) {
  throw new Error("JWT secret keys must be different");
}

if (
  !Number.isSafeInteger(accessTokenAge) ||
  accessTokenAge <= 0 ||
  !Number.isSafeInteger(refreshTokenAge) ||
  refreshTokenAge <= 0
) {
  throw new Error("Invalid JWT expiration configuration");
}

const TokenManager = {
  generateAccessToken: (id) => {
    return jwt.sign(
      {
        id,
        type: "access",
      },
      accessTokenKey,
      {
        algorithm: "HS256",
        expiresIn: accessTokenAge,
        jwtid: randomUUID(),
      },
    );
  },

  generateRefreshToken: (id) => {
    return jwt.sign(
      {
        id,
        type: "refresh",
      },
      refreshTokenKey,
      {
        algorithm: "HS256",
        expiresIn: refreshTokenAge,
        jwtid: randomUUID(),
      },
    );
  },

  verifyAccessToken: (token) => {
    try {
      const payload = jwt.verify(token, accessTokenKey, {
        algorithms: ["HS256"],
      });

      if (
        payload.type !== "access" ||
        typeof payload.id !== "string" ||
        !payload.id
      ) {
        throw new Error("Invalid access token payload");
      }

      return payload;
    } catch {
      throw new AuthenticationError("Invalid or expired access token");
    }
  },

  verifyRefreshToken: (token) => {
    try {
      const payload = jwt.verify(token, refreshTokenKey, {
        algorithms: ["HS256"],
      });

      if (
        payload.type !== "refresh" ||
        typeof payload.id !== "string" ||
        !payload.id
      ) {
        throw new Error("Invalid refresh token payload");
      }

      return payload;
    } catch {
      throw new InvariantError("Invalid or expired refresh token");
    }
  },
};

export default TokenManager;
