import { Like } from "../models/Like.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";
import { Notification } from "../models/Notification.js";
// ─── LIKE VIDEO ─────────────────────────────────────────────

export const likeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const existingLike = await Like.findOne({
      user: req.user._id,
      video: videoId,
    });

    if (existingLike) {
      return res.status(400).json({
        message: "You already liked this video.",
      });
    }

    await Like.create({
      user: req.user._id,
      video: videoId,
    });

    const likes = await Like.countDocuments({
      video: videoId,
    });
    if (video.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: video.owner,
        sender: req.user._id,
        type: "like",
        message: `${req.user.name || "Someone"} liked your video.`,
        video: video._id,
      });
    }
    res.status(201).json({
      message: "Video liked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Like video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to like video.",
    });
  }
};

// ─── UNLIKE VIDEO ───────────────────────────────────────────

export const unlikeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const like = await Like.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!like) {
      return res.status(404).json({
        message: "You have not liked this video.",
      });
    }

    const likes = await Like.countDocuments({
      video: videoId,
    });

    res.status(200).json({
      message: "Video unliked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Unlike video error:", err);

    res.status(500).json({
      message: err.message || "Failed to unlike video.",
    });
  }
};

// ─── LIKE SHORT ─────────────────────────────────────────────

export const likeShort = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const existingLike = await Like.findOne({
      user: req.user._id,
      short: shortId,
    });

    if (existingLike) {
      return res.status(400).json({
        message: "You already liked this short.",
      });
    }

    await Like.create({
      user: req.user._id,
      short: shortId,
    });

    const likes = await Like.countDocuments({
      short: shortId,
    });
    if (short.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: short.owner,
        sender: req.user._id,
        type: "like",
        message: `${req.user.name || "Someone"} liked your Short.`,
        short: short._id,
      });
    }
    res.status(201).json({
      message: "Short liked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Like short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to like short.",
    });
  }
};

// ─── UNLIKE SHORT ───────────────────────────────────────────

export const unlikeShort = async (req, res) => {
  try {
    const { shortId } = req.params;

    const like = await Like.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!like) {
      return res.status(404).json({
        message: "You have not liked this short.",
      });
    }

    const likes = await Like.countDocuments({
      short: shortId,
    });

    res.status(200).json({
      message: "Short unliked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Unlike short error:", err);

    res.status(500).json({
      message: err.message || "Failed to unlike short.",
    });
  }
};

// ─── GET VIDEO LIKE STATUS ─────────────────────────────────

export const getVideoLikeStatus = async (req, res) => {
  try {
    const { videoId } = req.params;

    const likes = await Like.countDocuments({
      video: videoId,
    });

    const liked = await Like.exists({
      user: req.user._id,
      video: videoId,
    });

    res.status(200).json({
      likes,
      liked: Boolean(liked),
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to get like status.",
    });
  }
};

// ─── GET SHORT LIKE STATUS ────────────────────────────────

export const getShortLikeStatus = async (req, res) => {
  try {
    const { shortId } = req.params;

    const likes = await Like.countDocuments({
      short: shortId,
    });

    const liked = await Like.exists({
      user: req.user._id,
      short: shortId,
    });

    res.status(200).json({
      likes,
      liked: Boolean(liked),
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to get like status.",
    });
  }
};

// ─── GET MY LIKED VIDEOS ─────────────────────────────────────

export const getMyLikedVideos = async (req, res) => {
  try {
    const likes = await Like.find({
      user: req.user._id,
      video: { $exists: true, $ne: null },
    })
      .populate({
        path: "video",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const videos = likes
      .filter((like) => like.video)
      .map((like) => ({
        ...like.video.toObject(),
        likedAt: like.createdAt,
      }));

    res.status(200).json({
      videos,
      total: videos.length,
    });
  } catch (err) {
    console.error("Get my liked videos error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch liked videos.",
    });
  }
};


// ─── GET MY LIKED SHORTS ─────────────────────────────────────

export const getMyLikedShorts = async (req, res) => {
  try {
    const likes = await Like.find({
      user: req.user._id,
      short: { $exists: true, $ne: null },
    })
      .populate({
        path: "short",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const shorts = likes
      .filter((like) => like.short)
      .map((like) => ({
        ...like.short.toObject(),
        likedAt: like.createdAt,
      }));

    res.status(200).json({
      shorts,
      total: shorts.length,
    });
  } catch (err) {
    console.error("Get my liked shorts error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch liked shorts.",
    });
  }
};