import express from "express";
import auth from "../middleware/auth.js";

import {
  logout,
  getMe,
  updateProfile,
  uploadProfilePic,
  uploadBannerImage,
} from "../controllers/userController.js";

import upload, { bannerUpload } from "../middleware/upload.js";

const router = express.Router();

router.post("/logout", logout);

router.get("/me", auth, getMe);

router.put("/profile", auth, updateProfile);

router.put("/profile-pic", auth, upload.single("profilePic"), uploadProfilePic);

router.put("/banner", auth, bannerUpload.single("banner"), uploadBannerImage);

export default router;
