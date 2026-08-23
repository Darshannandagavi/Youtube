import express from "express";

import auth from "../middleware/auth.js";

import {
  createReport,
  getMyReports,
  getMyReport,
} from "../controllers/reportController.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| User reports
|--------------------------------------------------------------------------
*/

router.post("/", auth, createReport);

router.get("/history", auth, getMyReports);

router.get("/:id", auth, getMyReport);

export default router;
