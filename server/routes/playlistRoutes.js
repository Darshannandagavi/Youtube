import express from "express";
import auth from "../middleware/auth.js";

import {
  createPlaylist,
  getMyPlaylists,
  getPlaylist,
  updatePlaylist,
  deletePlaylist,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
  addShortToPlaylist,
  removeShortFromPlaylist,
} from "../controllers/playlistController.js";

const router = express.Router();

// Playlist CRUD
router.post("/", auth, createPlaylist);
router.get("/", auth, getMyPlaylists);
router.get("/:id", auth, getPlaylist);
router.put("/:id", auth, updatePlaylist);
router.delete("/:id", auth, deletePlaylist);

// Videos
router.post("/:id/videos/:videoId", auth, addVideoToPlaylist);
router.delete("/:id/videos/:videoId", auth, removeVideoFromPlaylist);

// Shorts
router.post("/:id/shorts/:shortId", auth, addShortToPlaylist);
router.delete("/:id/shorts/:shortId", auth, removeShortFromPlaylist);

export default router;
