import { Comment } from "../models/Comment.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";
import { Notification } from "../models/Notification.js";
// ─── CREATE VIDEO COMMENT ──────────────────────────────────

export const createVideoComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { videoId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      user: req.user._id,
      video: videoId,
    });

    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );
    

    video = await Video.findById(videoId);

    if (video && video.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: video.owner,
        sender: req.user._id,
        type: "comment",
        message: `${req.user.name || "Someone"} commented on your video.`,
        video: video._id,
        comment: comment._id,
      });
    }
    res.status(201).json({
      message: "Comment added successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Create video comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add comment.",
    });
  }
};

// ─── GET VIDEO COMMENTS ────────────────────────────────────

export const getVideoComments = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const comments = await Comment.find({ video: videoId })
      .populate("user", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("Get video comments error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch comments.",
    });
  }
};

// ─── CREATE SHORT COMMENT ──────────────────────────────────

export const createShortComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { shortId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      user: req.user._id,
      short: shortId,
    });
    await Notification.create({
      recipient: short.owner,
      sender: req.user._id,
      type: "comment",
      message: `${req.user.name || "Someone"} commented on your Short.`,
      short: short._id,
      comment: comment._id,
    });
    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );

    res.status(201).json({
      message: "Comment added successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Create short comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add comment.",
    });
  }
};

// ─── GET SHORT COMMENTS ────────────────────────────────────

export const getShortComments = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const comments = await Comment.find({ short: shortId })
      .populate("user", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("Get short comments error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch comments.",
    });
  }
};

// ─── UPDATE COMMENT ─────────────────────────────────────────

export const updateComment = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found.",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this comment.",
      });
    }

    comment.content = content.trim();

    await comment.save();

    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );

    res.status(200).json({
      message: "Comment updated successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Update comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid comment ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update comment.",
    });
  }
};

// ─── DELETE COMMENT ─────────────────────────────────────────

export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found.",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this comment.",
      });
    }

    await Comment.findByIdAndDelete(comment._id);

    res.status(200).json({
      message: "Comment deleted successfully.",
    });
  } catch (err) {
    console.error("Delete comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid comment ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete comment.",
    });
  }
};
