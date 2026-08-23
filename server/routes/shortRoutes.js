import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createShort,
  getShorts,
  getShort,
  updateShort,
  deleteShort,
} from "../controllers/shortController.js";

const router = express.Router();

// Public
router.get("/", getShorts);
router.get("/:id", getShort);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createShort,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateShort,
);

router.delete("/:id", auth, deleteShort);

export default router;
