import { Notification } from "../models/Notification.js";

// ─── GET MY NOTIFICATIONS ──────────────────────────────────

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user._id,
    })
      .populate("sender", "name imageUrl profilePic")
      .populate("video", "title thumbnailUrl")
      .populate("short", "title thumbnailUrl")
      .populate("comment", "content")
      .sort({
        createdAt: -1,
      })
      .limit(100);

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      notifications,
      unreadCount,
    });
  } catch (err) {
    console.error("Get notifications error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch notifications.",
    });
  }
};

// ─── GET UNREAD COUNT ──────────────────────────────────────

export const getUnreadNotificationCount = async (req, res) => {
  try {
    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      unreadCount,
    });
  } catch (err) {
    console.error("Get unread notification count error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch unread count.",
    });
  }
};

// ─── MARK ONE AS READ ──────────────────────────────────────

export const markNotificationAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        recipient: req.user._id,
      },
      {
        isRead: true,
      },
      {
        new: true,
      },
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found.",
      });
    }

    res.status(200).json({
      message: "Notification marked as read.",
      notification,
    });
  } catch (err) {
    console.error("Mark notification read error:", err);

    res.status(500).json({
      message: err.message || "Failed to update notification.",
    });
  }
};

// ─── MARK ALL AS READ ────────────────────────────────

export const markAllNotificationsAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        recipient: req.user._id,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
        },
      },
    );

    res.status(200).json({
      message: "All notifications marked as read.",
    });
  } catch (err) {
    console.error("Mark all notifications read error:", err);

    res.status(500).json({
      message: err.message || "Failed to update notifications.",
    });
  }
};

// ─── DELETE ONE ────────────────────────────────────────────

export const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      recipient: req.user._id,
    });

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found.",
      });
    }

    res.status(200).json({
      message: "Notification deleted successfully.",
    });
  } catch (err) {
    console.error("Delete notification error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete notification.",
    });
  }
};

// ─── DELETE ALL ────────────────────────────────────────────

export const clearNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({
      recipient: req.user._id,
    });

    res.status(200).json({
      message: "Notifications cleared successfully.",
    });
  } catch (err) {
    console.error("Clear notifications error:", err);

    res.status(500).json({
      message: err.message || "Failed to clear notifications.",
    });
  }
};
