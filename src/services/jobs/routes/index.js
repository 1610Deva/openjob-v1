import express from "express";

import {
  createJob,
  getJobs,
  getJobById,
  getJobsByCompanyId,
  getJobsByCategoryId,
  editJobById,
  deleteJobById,
} from "../controller/job-controller.js";

import { jobPayloadSchema, jobQuerySchema } from "../validator/schema.js";

import authenticateToken from "../../../middlewares/auth.js";

import validate from "../../../middlewares/validate.js";

import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

// Public routes
router.get("/jobs", validate(jobQuerySchema, "query"), asyncHandler(getJobs));

router.get("/jobs/company/:companyId", asyncHandler(getJobsByCompanyId));

router.get("/jobs/category/:categoryId", asyncHandler(getJobsByCategoryId));

router.get("/jobs/:id", asyncHandler(getJobById));

// Protected routes
router.post(
  "/jobs",
  authenticateToken,
  validate(jobPayloadSchema),
  asyncHandler(createJob),
);

router.put(
  "/jobs/:id",
  authenticateToken,
  validate(jobPayloadSchema),
  asyncHandler(editJobById),
);

router.delete("/jobs/:id", authenticateToken, asyncHandler(deleteJobById));

export default router;
