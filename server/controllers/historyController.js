import { History } from "../models/History.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── ADD VIDEO TO HISTORY ───────────────────────────────────

export const addVideoToHistory = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    // Update existing entry so it becomes the latest item.
    const history = await History.findOneAndUpdate(
      {
        user: req.user._id,
        video: videoId,
      },
      {
        $set: {
          short: null,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          user: req.user._id,
          video: videoId,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      message: "Video added to history.",
      history,
    });
  } catch (err) {
    console.error("Add video history error:", err);

    res.status(500).json({
      message: err.message || "Failed to add video to history.",
    });
  }
};

// ─── ADD SHORT TO HISTORY ──────────────────────────────────

export const addShortToHistory = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const history = await History.findOneAndUpdate(
      {
        user: req.user._id,
        short: shortId,
      },
      {
        $set: {
          video: null,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          user: req.user._id,
          short: shortId,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      message: "Short added to history.",
      history,
    });
  } catch (err) {
    console.error("Add short history error:", err);

    res.status(500).json({
      message: err.message || "Failed to add short to history.",
    });
  }
};

// ─── GET MY HISTORY ─────────────────────────────────────────

export const getHistory = async (req, res) => {
  try {
    const items = await History.find({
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
      .sort({ updatedAt: -1 });

    const videos = [];
    const shorts = [];

    items.forEach((item) => {
      if (item.video) {
        videos.push({
          ...item.video.toObject(),
          watchedAt: item.updatedAt,
        });
      }

      if (item.short) {
        shorts.push({
          ...item.short.toObject(),
          watchedAt: item.updatedAt,
        });
      }
    });

    res.status(200).json({
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get history error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch history.",
    });
  }
};

// ─── REMOVE VIDEO FROM HISTORY ─────────────────────────────

export const removeVideoFromHistory = async (req, res) => {
  try {
    const { videoId } = req.params;

    const result = await History.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!result) {
      return res.status(404).json({
        message: "Video is not in your history.",
      });
    }

    res.status(200).json({
      message: "Video removed from history.",
    });
  } catch (err) {
    console.error("Remove video from history error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from history.",
    });
  }
};

// ─── REMOVE SHORT FROM HISTORY ─────────────────────────────

export const removeShortFromHistory = async (req, res) => {
  try {
    const { shortId } = req.params;

    const result = await History.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!result) {
      return res.status(404).json({
        message: "Short is not in your history.",
      });
    }

    res.status(200).json({
      message: "Short removed from history.",
    });
  } catch (err) {
    console.error("Remove short from history error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from history.",
    });
  }
};

// ─── CLEAR HISTORY ──────────────────────────────────────────

export const clearHistory = async (req, res) => {
  try {
    await History.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      message: "Watch history cleared successfully.",
    });
  } catch (err) {
    console.error("Clear history error:", err);

    res.status(500).json({
      message: err.message || "Failed to clear watch history.",
    });
  }
};
