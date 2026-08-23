import express from "express";

import {
  incrementVideoView,
  incrementShortView,
} from "../controllers/viewController.js";

const router = express.Router();

router.post("/videos/:videoId", incrementVideoView);
router.post("/shorts/:shortId", incrementShortView);

export default router;
