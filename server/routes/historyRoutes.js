import express from "express";

import {
  addVideoToHistory,
  addShortToHistory,
  getHistory,
  removeVideoFromHistory,
  removeShortFromHistory,
  clearHistory,
} from "../controllers/historyController.js";
import auth from "../middleware/auth.js";


const router = express.Router();

// Get current user's watch history
router.get("/", auth, getHistory);

// Add watched video
router.post("/videos/:videoId", auth, addVideoToHistory);

// Add watched short
router.post("/shorts/:shortId", auth, addShortToHistory);

// Remove one video
router.delete("/videos/:videoId", auth, removeVideoFromHistory);

// Remove one short
router.delete("/shorts/:shortId", auth, removeShortFromHistory);

// Clear entire history
router.delete("/", auth, clearHistory);

export default router;
