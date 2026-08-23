import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── INCREMENT VIDEO VIEW ──────────────────────────────────

export const incrementVideoView = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findByIdAndUpdate(
      videoId,
      { $inc: { views: 1 } },
      { new: true },
    );

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    res.status(200).json({
      message: "Video view recorded.",
      views: video.views,
    });
  } catch (err) {
    console.error("Increment video view error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to record video view.",
    });
  }
};

// ─── INCREMENT SHORT VIEW ──────────────────────────────────

export const incrementShortView = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findByIdAndUpdate(
      shortId,
      { $inc: { views: 1 } },
      { new: true },
    );

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    res.status(200).json({
      message: "Short view recorded.",
      views: short.views,
    });
  } catch (err) {
    console.error("Increment short view error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to record short view.",
    });
  }
};
