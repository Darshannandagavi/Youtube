import express from "express";

import {
  createFeedback,
  getMyFeedback,
} from "../controllers/feedbackController.js";
import auth from "../middleware/auth.js";


const router = express.Router();

router.post("/", auth, createFeedback);

router.get("/my", auth, getMyFeedback);

export default router;
