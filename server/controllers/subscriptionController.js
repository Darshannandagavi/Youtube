import { Subscription } from "../models/Subscription.js";
import User from "../models/User.js";
import { Notification } from "../models/Notification.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── SUBSCRIBE ──────────────────────────────────────────────

export const subscribe = async (req, res) => {
  try {
    const { channelId } = req.params;

    if (req.user._id.toString() === channelId) {
      return res.status(400).json({
        message: "You cannot subscribe to yourself.",
      });
    }

    const channel = await User.findById(channelId);

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const existingSubscription = await Subscription.findOne({
      subscriber: req.user._id,
      channel: channelId,
    });

    if (existingSubscription) {
      return res.status(400).json({
        message: "You are already subscribed to this channel.",
      });
    }

    await Subscription.create({
      subscriber: req.user._id,
      channel: channelId,
    });

    await Notification.create({
      recipient: channelId,
      sender: req.user._id,
      type: "subscribe",
      message: `${req.user.name || "Someone"} subscribed to your channel.`,
    });

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(201).json({
      message: "Subscribed successfully.",
      subscribed: true,
      subscriberCount,
    });
  } catch (err) {
    console.error("Subscribe error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to subscribe.",
    });
  }
};

// ─── UNSUBSCRIBE ────────────────────────────────────────────

export const unsubscribe = async (req, res) => {
  try {
    const { channelId } = req.params;

    const subscription = await Subscription.findOneAndDelete({
      subscriber: req.user._id,
      channel: channelId,
    });

    if (!subscription) {
      return res.status(404).json({
        message: "You are not subscribed to this channel.",
      });
    }

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(200).json({
      message: "Unsubscribed successfully.",
      subscribed: false,
      subscriberCount,
    });
  } catch (err) {
    console.error("Unsubscribe error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to unsubscribe.",
    });
  }
};

// ─── SUBSCRIPTION STATUS ───────────────────────────────────

export const getSubscriptionStatus = async (req, res) => {
  try {
    const { channelId } = req.params;

    const channel = await User.findById(channelId).select(
      "_id name imageUrl profilePic",
    );

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const subscription = await Subscription.findOne({
      subscriber: req.user._id,
      channel: channelId,
    });

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(200).json({
      channel,
      subscribed: Boolean(subscription),
      subscriberCount,
    });
  } catch (err) {
    console.error("Get subscription status error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to get subscription status.",
    });
  }
};

// ─── GET MY SUBSCRIPTIONS ──────────────────────────────────
export const getMySubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({
      subscriber: req.user._id,
    })
      .populate("channel", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    const result = await Promise.all(
      subscriptions.map(async (subscription) => {
        const channel = subscription.channel;

        if (!channel) return null;

        const subscriberCount = await Subscription.countDocuments({
          channel: channel._id,
        });

        const videos = await Video.find({
          owner: channel._id,
        })
          .select(
            "title description thumbnailUrl videoUrl views duration createdAt owner",
          )
          .sort({ createdAt: -1 })
          .limit(6);

        const shorts = await Short.find({
          owner: channel._id,
        })
          .select(
            "title description thumbnailUrl videoUrl views createdAt owner",
          )
          .sort({ createdAt: -1 })
          .limit(6);

        return {
          _id: subscription._id,

          subscribedAt: subscription.createdAt,

          channel: {
            _id: channel._id,
            name: channel.name,
            imageUrl: channel.imageUrl,
            profilePic: channel.profilePic,
            subscriberCount,
          },

          videos,
          shorts,
        };
      }),
    );

    res.status(200).json({
      subscriptions: result.filter(Boolean),
    });
  } catch (err) {
    console.error("Get subscriptions error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch subscriptions.",
    });
  }
};
// ─── GET CHANNEL SUBSCRIBERS ────────────────────────────────

export const getChannelSubscribers = async (req, res) => {
  try {
    const { channelId } = req.params;

    const channel = await User.findById(channelId);

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const subscriptions = await Subscription.find({
      channel: channelId,
    })
      .populate("subscriber", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json({
      subscribers: subscriptions,
      total: subscriptions.length,
    });
  } catch (err) {
    console.error("Get channel subscribers error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch subscribers.",
    });
  }
};
