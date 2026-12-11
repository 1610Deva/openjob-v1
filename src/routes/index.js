import express from "express";

import response from "../utils/response.js";
import userRoutes from "../services/users/routes/index.js";

import authenticationRoutes from "../services/authentication/routes/index.js";
import companyRoutes from "../services/companies/routes/index.js";
import categoryRoutes from "../services/categories/routes/index.js";
import jobRoutes from "../services/jobs/routes/index.js";
import applicationRoutes from "../services/applications/routes/index.js";
import bookmarkRoutes from "../services/bookmarks/routes/index.js";
import profileRoutes from "../services/profile/routes/index.js";

const router = express.Router();

router.get("/health", (req, res) => {
  return response(res, 200, "OpenJob RESTful API V1 is running!");
});

router.use(userRoutes);
router.use(authenticationRoutes);
router.use(companyRoutes);
router.use(categoryRoutes);
router.use(jobRoutes);
router.use(applicationRoutes);
router.use(bookmarkRoutes);
router.use(profileRoutes);

export default router;
