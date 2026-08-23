import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createVideo,
  getVideos,
  getVideo,
  updateVideo,
  deleteVideo,
} from "../controllers/videoController.js";

const router = express.Router();

// Public
router.get("/", getVideos);
router.get("/:id", getVideo);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createVideo,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateVideo,
);

router.delete("/:id", auth, deleteVideo);

export default router;
