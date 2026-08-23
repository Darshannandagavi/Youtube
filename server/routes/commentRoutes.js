import express from "express";
import auth from "../middleware/auth.js";

import {
  createVideoComment,
  getVideoComments,
  createShortComment,
  getShortComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

// Video comments
router.post("/videos/:videoId", auth, createVideoComment);
router.get("/videos/:videoId", getVideoComments);

// Short comments
router.post("/shorts/:shortId", auth, createShortComment);
router.get("/shorts/:shortId", getShortComments);

// Comment CRUD
router.put("/:id", auth, updateComment);
router.delete("/:id", auth, deleteComment);

export default router;
