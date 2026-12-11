import express from "express";

import {
  createCategory,
  getCategories,
  getCategoryById,
  editCategoryById,
  deleteCategoryById,
} from "../controller/category-controller.js";

import { categoryPayloadSchema } from "../validator/schema.js";

import authenticateToken from "../../../middlewares/auth.js";

import validate from "../../../middlewares/validate.js";

import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

// Public routes
router.get("/categories", asyncHandler(getCategories));

router.get("/categories/:id", asyncHandler(getCategoryById));

// Protected routes
router.post(
  "/categories",
  authenticateToken,
  validate(categoryPayloadSchema),
  asyncHandler(createCategory),
);

router.put(
  "/categories/:id",
  authenticateToken,
  validate(categoryPayloadSchema),
  asyncHandler(editCategoryById),
);

router.delete(
  "/categories/:id",
  authenticateToken,
  asyncHandler(deleteCategoryById),
);

export default router;
