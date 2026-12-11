import express from "express";

import {
  createCompany,
  getCompanies,
  getCompanyById,
  editCompanyById,
  deleteCompanyById,
} from "../controller/company-controller.js";

import { companyPayloadSchema } from "../validator/schema.js";

import authenticateToken from "../../../middlewares/auth.js";

import validate from "../../../middlewares/validate.js";

import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

// Public routes
router.get("/companies", asyncHandler(getCompanies));

router.get("/companies/:id", asyncHandler(getCompanyById));

// Protected routes
router.post(
  "/companies",
  authenticateToken,
  validate(companyPayloadSchema),
  asyncHandler(createCompany),
);

router.put(
  "/companies/:id",
  authenticateToken,
  validate(companyPayloadSchema),
  asyncHandler(editCompanyById),
);

router.delete(
  "/companies/:id",
  authenticateToken,
  asyncHandler(deleteCompanyById),
);

export default router;
