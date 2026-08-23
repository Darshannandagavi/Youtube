import express from "express";
import auth from "../middleware/auth.js";

import {
  addVideoToWatchLater,
  removeVideoFromWatchLater,
  addShortToWatchLater,
  removeShortFromWatchLater,
  getWatchLater,
} from "../controllers/watchLaterController.js";

const router = express.Router();

// Get current user's Watch Later
router.get("/", auth, getWatchLater);

// Videos
router.post("/videos/:videoId", auth, addVideoToWatchLater);
router.delete("/videos/:videoId", auth, removeVideoFromWatchLater);

// Shorts
router.post("/shorts/:shortId", auth, addShortToWatchLater);
router.delete("/shorts/:shortId", auth, removeShortFromWatchLater);

export default router;
