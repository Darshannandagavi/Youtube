import express from "express";
import auth from "../middleware/auth.js";

import {
  likeVideo,
  unlikeVideo,
  likeShort,
  unlikeShort,
  getVideoLikeStatus,
  getShortLikeStatus,
  getMyLikedVideos,
  getMyLikedShorts,
} from "../controllers/likeController.js";

const router = express.Router();

// Videos
// My liked content
router.get("/videos", auth, getMyLikedVideos);
router.get("/shorts", auth, getMyLikedShorts);

// Videos
router.post("/videos/:videoId", auth, likeVideo);
router.delete("/videos/:videoId", auth, unlikeVideo);
router.get("/videos/:videoId", auth, getVideoLikeStatus);

// Shorts
router.post("/shorts/:shortId", auth, likeShort);
router.delete("/shorts/:shortId", auth, unlikeShort);
router.get("/shorts/:shortId", auth, getShortLikeStatus);

export default router;
