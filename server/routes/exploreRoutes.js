import express from "express";
import auth from "../middleware/auth.js";
import adminOnly from "../middleware/adminOnly.js";
import {
  getCategories,
  getCategoryContent,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/exploreController.js";

const router = express.Router();

// Public Explore endpoints
router.get("/categories", getCategories);
router.get("/categories/:slug", getCategoryContent);

// Category management
// Protect these with auth for now.
// Later these can additionally be restricted to admins.
router.post("/categories", auth,adminOnly, createCategory);
router.put("/categories/:id", auth,adminOnly, updateCategory);
router.delete("/categories/:id", auth,adminOnly, deleteCategory);

export default router;
