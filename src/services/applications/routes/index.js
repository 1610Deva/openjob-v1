import express from "express";

import {
  createApplication,
  getApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  editApplicationStatusById,
  deleteApplicationById,
} from "../controller/application-controller.js";

import {
  applicationPayloadSchema,
  applicationStatusPayloadSchema,
} from "../validator/schema.js";

import authenticateToken from "../../../middlewares/auth.js";

import validate from "../../../middlewares/validate.js";

import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

router.post(
  "/applications",
  authenticateToken,
  validate(applicationPayloadSchema),
  asyncHandler(createApplication),
);

router.get("/applications", authenticateToken, asyncHandler(getApplications));

router.get(
  "/applications/user/:userId",
  authenticateToken,
  asyncHandler(getApplicationsByUserId),
);

router.get(
  "/applications/job/:jobId",
  authenticateToken,
  asyncHandler(getApplicationsByJobId),
);

router.get(
  "/applications/:id",
  authenticateToken,
  asyncHandler(getApplicationById),
);

router.put(
  "/applications/:id",
  authenticateToken,
  validate(applicationStatusPayloadSchema),
  asyncHandler(editApplicationStatusById),
);

router.delete(
  "/applications/:id",
  authenticateToken,
  asyncHandler(deleteApplicationById),
);

export default router;
