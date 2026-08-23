import express from "express";
import auth from "../middleware/auth.js";

import {
  subscribe,
  unsubscribe,
  getSubscriptionStatus,
  getMySubscriptions,
  getChannelSubscribers,
} from "../controllers/subscriptionController.js";

const router = express.Router();

// My subscriptions
router.get("/", auth, getMySubscriptions);

// Subscribe / unsubscribe
router.post("/:channelId", auth, subscribe);
router.delete("/:channelId", auth, unsubscribe);

// Check whether I am subscribed to a channel
router.get("/:channelId/status", auth, getSubscriptionStatus);

// Get subscribers of a channel
router.get("/:channelId/subscribers", auth, getChannelSubscribers);

export default router;
