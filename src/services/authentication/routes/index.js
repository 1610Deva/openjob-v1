import express from "express";

import {
  login,
  refreshAuthentication,
  logout,
} from "../controllers/authentication-controller.js";

import {
  loginPayloadSchema,
  refreshTokenPayloadSchema,
} from "../validators/schema.js";

import validate from "../../../middlewares/validate.js";
import authenticateToken from "../../../middlewares/auth.js";
import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

router.post(
  "/authentications",
  validate(loginPayloadSchema),
  asyncHandler(login),
);

router.put(
  "/authentications",
  validate(refreshTokenPayloadSchema),
  asyncHandler(refreshAuthentication),
);

router.delete(
  "/authentications",
  authenticateToken,
  validate(refreshTokenPayloadSchema),
  asyncHandler(logout),
);

export default router;
