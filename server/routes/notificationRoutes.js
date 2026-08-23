import express from "express";
import auth from "../middleware/auth.js";

import {
  getNotifications,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearNotifications,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", auth, getNotifications);

router.get("/unread-count", auth, getUnreadNotificationCount);

router.put("/read-all", auth, markAllNotificationsAsRead);

router.put("/:id/read", auth, markNotificationAsRead);

router.delete("/:id", auth, deleteNotification);

router.delete("/", auth, clearNotifications);

export default router;
