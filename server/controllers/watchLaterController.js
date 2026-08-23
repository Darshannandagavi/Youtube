import { WatchLater } from "../models/WatchLater.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── ADD VIDEO TO WATCH LATER ───────────────────────────────

export const addVideoToWatchLater = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const existing = await WatchLater.findOne({
      user: req.user._id,
      video: videoId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Video is already in Watch Later.",
      });
    }

    await WatchLater.create({
      user: req.user._id,
      video: videoId,
    });

    res.status(201).json({
      message: "Video added to Watch Later.",
    });
  } catch (err) {
    console.error("Add video to Watch Later error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add video to Watch Later.",
    });
  }
};

// ─── REMOVE VIDEO FROM WATCH LATER ──────────────────────────

export const removeVideoFromWatchLater = async (req, res) => {
  try {
    const { videoId } = req.params;

    const deleted = await WatchLater.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Video is not in Watch Later.",
      });
    }

    res.status(200).json({
      message: "Video removed from Watch Later.",
    });
  } catch (err) {
    console.error("Remove video from Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from Watch Later.",
    });
  }
};

// ─── ADD SHORT TO WATCH LATER ───────────────────────────────

export const addShortToWatchLater = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const existing = await WatchLater.findOne({
      user: req.user._id,
      short: shortId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Short is already in Watch Later.",
      });
    }

    await WatchLater.create({
      user: req.user._id,
      short: shortId,
    });

    res.status(201).json({
      message: "Short added to Watch Later.",
    });
  } catch (err) {
    console.error("Add short to Watch Later error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add short to Watch Later.",
    });
  }
};

// ─── REMOVE SHORT FROM WATCH LATER ──────────────────────────

export const removeShortFromWatchLater = async (req, res) => {
  try {
    const { shortId } = req.params;

    const deleted = await WatchLater.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Short is not in Watch Later.",
      });
    }

    res.status(200).json({
      message: "Short removed from Watch Later.",
    });
  } catch (err) {
    console.error("Remove short from Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from Watch Later.",
    });
  }
};

// ─── GET MY WATCH LATER ─────────────────────────────────────

export const getWatchLater = async (req, res) => {
  try {
    const items = await WatchLater.find({
      user: req.user._id,
    })
      .populate({
        path: "video",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "short",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const videos = [];
    const shorts = [];

    items.forEach((item) => {
      if (item.video) {
        videos.push({
          ...item.video.toObject(),
          addedAt: item.createdAt,
        });
      }

      if (item.short) {
        shorts.push({
          ...item.short.toObject(),
          addedAt: item.createdAt,
        });
      }
    });

    res.status(200).json({
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch Watch Later.",
    });
  }
};
