import express from "express";

import { createUser, getUserById } from "../controllers/user-controller.js";

import { userPayloadSchema } from "../validators/schema.js";

import validate from "../../../middlewares/validate.js";
import asyncHandler from "../../../utils/async-handler.js";

const router = express.Router();

router.post("/users", validate(userPayloadSchema), asyncHandler(createUser));

router.get("/users/:id", asyncHandler(getUserById));

export default router;
