# Project Context

You are helping with an existing software project.

## Instructions

1. First understand the project architecture before answering.
2. Do not modify unrelated files.
3. Reuse the existing project structure and coding style.
4. Make only the minimum required changes.
5. Mention every file that needs to be modified.
6. If additional files are required, ask only for those files.

---

## Project Structure

```text
├── config
│   └── cloudinaryConfig.js
├── controllers
│   ├── adminController.js
│   ├── commentController.js
│   ├── exploreController.js
│   ├── historyController.js
│   ├── likeController.js
│   ├── playlistController.js
│   ├── searchController.js
│   ├── shortController.js
│   ├── subscriptionController.js
│   ├── userController.js
│   ├── videoController.js
│   ├── viewController.js
│   └── watchLaterController.js
├── index.js
├── middleware
│   ├── adminOnly.js
│   ├── auth.js
│   ├── upload.js
│   └── videoUpload.js
├── models
│   ├── Category.js
│   ├── Comment.js
│   ├── History.js
│   ├── Like.js
│   ├── Playlist.js
│   ├── Short.js
│   ├── Subscription.js
│   ├── User.js
│   ├── Video.js
│   └── WatchLater.js
├── package.json
├── routes
│   ├── adminRoutes.js
│   ├── commentRoutes.js
│   ├── exploreRoutes.js
│   ├── historyRoutes.js
│   ├── likeRoutes.js
│   ├── playlistRoutes.js
│   ├── searchRoutes.js
│   ├── shortRoutes.js
│   ├── subscriptionRoutes.js
│   ├── userRoutes.js
│   ├── videoRoutes.js
│   ├── viewRoutes.js
│   └── watchLaterRoutes.js
└── scripts
    └── assignDefaultCategory.js
```

===============================================================================
FILE: config/cloudinaryConfig.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
```

===============================================================================
FILE: controllers/adminController.js
===============================================================================

```js
import { clerkClient } from "@clerk/express";
import User from "../models/User.js";

// ─── GET ALL USERS ───────────────────────────────────────
export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }
    const users = await User.find().select("-clerkId -password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// ─── BAN / UNBAN USER ────────────────────────────────────
export const toggleBanUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot ban your own account." });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isBanned = !user.isBanned;
    await User.findByIdAndUpdate(user._id, { $set: { isBanned } }, { runValidators: false });

    res.status(200).json({
      message: isBanned ? "User banned successfully." : "User unbanned successfully.",
      isBanned,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── CHANGE USER ROLE ────────────────────────────────────
export const changeUserRole = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    const { role } = req.body;

    if (!role || !["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Role must be user or admin." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot change your own role." });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: false }
    ).select("-clerkId -password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ message: "Role updated successfully.", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

```

===============================================================================
FILE: controllers/commentController.js
===============================================================================

```js
import { Comment } from "../models/Comment.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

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
```

===============================================================================
FILE: controllers/exploreController.js
===============================================================================

```js
import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── GET ALL CATEGORIES ────────────────────────────────────

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 }).lean();

    res.status(200).json(categories);
  } catch (err) {
    console.error("Get categories error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch categories.",
    });
  }
};

// ─── GET CONTENT BY CATEGORY ────────────────────────────────

export const getCategoryContent = async (req, res) => {
  try {
    const { slug } = req.params;

    const category = await Category.findOne({
      slug: slug.toLowerCase(),
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videos, shorts] = await Promise.all([
      Video.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      category,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get category content error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch category content.",
    });
  }
};

// ─── CREATE CATEGORY ────────────────────────────────────────

export const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Category name is required.",
      });
    }

    const generatedSlug =
      slug?.trim().toLowerCase() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const existingCategory = await Category.findOne({
      $or: [{ name: name.trim() }, { slug: generatedSlug }],
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "Category already exists.",
      });
    }

    const category = await Category.create({
      name: name.trim(),
      slug: generatedSlug,
      description: description?.trim() || "",
    });

    res.status(201).json({
      message: "Category created successfully.",
      category,
    });
  } catch (err) {
    console.error("Create category error:", err);

    res.status(500).json({
      message: err.message || "Failed to create category.",
    });
  }
};

// ─── UPDATE CATEGORY ────────────────────────────────────────

export const updateCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Category name cannot be empty.",
        });
      }

      category.name = name.trim();
    }

    if (slug !== undefined) {
      if (!slug.trim()) {
        return res.status(400).json({
          message: "Category slug cannot be empty.",
        });
      }

      category.slug = slug.trim().toLowerCase();
    }

    if (description !== undefined) {
      category.description = description.trim();
    }

    await category.save();

    res.status(200).json({
      message: "Category updated successfully.",
      category,
    });
  } catch (err) {
    console.error("Update category error:", err);

    res.status(500).json({
      message: err.message || "Failed to update category.",
    });
  }
};

// ─── DELETE CATEGORY ────────────────────────────────────────

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videoCount, shortCount] = await Promise.all([
      Video.countDocuments({ category: category._id }),
      Short.countDocuments({ category: category._id }),
    ]);

    if (videoCount > 0 || shortCount > 0) {
      return res.status(400).json({
        message: "Cannot delete a category that contains videos or shorts.",
      });
    }

    await Category.findByIdAndDelete(category._id);

    res.status(200).json({
      message: "Category deleted successfully.",
    });
  } catch (err) {
    console.error("Delete category error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete category.",
    });
  }
};
```

===============================================================================
FILE: controllers/historyController.js
===============================================================================

```js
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
```

===============================================================================
FILE: controllers/likeController.js
===============================================================================

```js
import { Like } from "../models/Like.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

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
```

===============================================================================
FILE: controllers/playlistController.js
===============================================================================

```js
import Playlist from "../models/Playlist.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── CREATE PLAYLIST ────────────────────────────────────────

export const createPlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Playlist name is required.",
      });
    }

    const playlist = await Playlist.create({
      name: name.trim(),
      description: description?.trim() || "",
      owner: req.user._id,
    });

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(201).json({
      message: "Playlist created successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Create playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to create playlist.",
    });
  }
};

// ─── GET MY PLAYLISTS ───────────────────────────────────────

export const getMyPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({
      owner: req.user._id,
    })
      .populate("owner", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(playlists);
  } catch (err) {
    console.error("Get playlists error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch playlists.",
    });
  }
};

// ─── GET SINGLE PLAYLIST ────────────────────────────────────

export const getPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate({
        path: "videos",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "shorts",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      });

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    res.status(200).json(playlist);
  } catch (err) {
    console.error("Get playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch playlist.",
    });
  }
};

// ─── UPDATE PLAYLIST ────────────────────────────────────────

export const updatePlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this playlist.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Playlist name cannot be empty.",
        });
      }

      playlist.name = name.trim();
    }

    if (description !== undefined) {
      playlist.description = description.trim();
    }

    await playlist.save();

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(200).json({
      message: "Playlist updated successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Update playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to update playlist.",
    });
  }
};

// ─── DELETE PLAYLIST ─────────────────────────────────────────

export const deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this playlist.",
      });
    }

    await Playlist.findByIdAndDelete(playlist._id);

    res.status(200).json({
      message: "Playlist deleted successfully.",
    });
  } catch (err) {
    console.error("Delete playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete playlist.",
    });
  }
};

// ─── ADD VIDEO TO PLAYLIST ──────────────────────────────────

export const addVideoToPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (playlist.videos.some((id) => id.toString() === videoId)) {
      return res.status(400).json({
        message: "Video is already in this playlist.",
      });
    }

    playlist.videos.push(videoId);

    await playlist.save();

    res.status(200).json({
      message: "Video added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add video to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add video to playlist.",
    });
  }
};

// ─── REMOVE VIDEO FROM PLAYLIST ─────────────────────────────

export const removeVideoFromPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const videoExists = playlist.videos.some(
      (video) => video.toString() === videoId,
    );

    if (!videoExists) {
      return res.status(404).json({
        message: "Video is not in this playlist.",
      });
    }

    playlist.videos = playlist.videos.filter(
      (video) => video.toString() !== videoId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Video removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove video from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from playlist.",
    });
  }
};

// ─── ADD SHORT TO PLAYLIST ─────────────────────────────────

export const addShortToPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (playlist.shorts.some((id) => id.toString() === shortId)) {
      return res.status(400).json({
        message: "Short is already in this playlist.",
      });
    }

    playlist.shorts.push(shortId);

    await playlist.save();

    res.status(200).json({
      message: "Short added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add short to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add short to playlist.",
    });
  }
};

// ─── REMOVE SHORT FROM PLAYLIST ─────────────────────────────

export const removeShortFromPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const shortExists = playlist.shorts.some(
      (short) => short.toString() === shortId,
    );

    if (!shortExists) {
      return res.status(404).json({
        message: "Short is not in this playlist.",
      });
    }

    playlist.shorts = playlist.shorts.filter(
      (short) => short.toString() !== shortId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Short removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove short from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from playlist.",
    });
  }
};
```

===============================================================================
FILE: controllers/searchController.js
===============================================================================

```js
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── SEARCH VIDEOS AND SHORTS ──────────────────────────────

export const searchContent = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Search query is required.",
      });
    }

    const searchQuery = q.trim();

    const searchRegex = new RegExp(searchQuery, "i");

    const [videos, shorts] = await Promise.all([
      Video.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      query: searchQuery,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Search content error:", err);

    res.status(500).json({
      message: err.message || "Failed to search content.",
    });
  }
};
```

===============================================================================
FILE: controllers/shortController.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import { Short } from "../models/Short.js";
import { Category } from "../models/Category.js";

const uploadToCloudinary = (buffer, resourceType, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ─── CREATE SHORT ───────────────────────────────────────────

export const createShort = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required.",
      });
    }

    const categoryExists = await Category.exists({
      _id: category,
    });

    if (!categoryExists) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    if (!req.files?.video?.[0]) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    if (!req.files?.thumbnail?.[0]) {
      return res.status(400).json({
        message: "Thumbnail file is required.",
      });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail[0];

    const videoUpload = await uploadToCloudinary(
      videoFile.buffer,
      "video",
      "youtube/shorts",
    );

    let thumbnailUpload;

    try {
      thumbnailUpload = await uploadToCloudinary(
        thumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );
    } catch (error) {
      await deleteFromCloudinary(videoUpload.public_id, "video");
      throw error;
    }

    const short = await Short.create({
      title: title.trim(),
      description: description.trim(),

      videoUrl: videoUpload.secure_url,
      videoPublicId: videoUpload.public_id,

      thumbnailUrl: thumbnailUpload.secure_url,
      thumbnailPublicId: thumbnailUpload.public_id,

      owner: req.user._id,
      category,

      views: 0,
    });

    res.status(201).json({
      message: "Short uploaded successfully.",
      short,
    });
  } catch (err) {
    console.error("Create short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to upload short.",
    });
  }
};

// ─── GET ALL SHORTS ─────────────────────────────────────────

export const getShorts = async (req, res) => {
  try {
    const shorts = await Short.find()
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description")
      .sort({ createdAt: -1 });

    res.status(200).json(shorts);
  } catch (err) {
    console.error("Get shorts error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch shorts.",
    });
  }
};

// ─── GET SINGLE SHORT ──────────────────────────────────────

export const getShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description");

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    res.status(200).json(short);
  } catch (err) {
    console.error("Get short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch short.",
    });
  }
};

// ─── UPDATE SHORT ──────────────────────────────────────────

export const updateShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this short.",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Title cannot be empty.",
        });
      }

      short.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty.",
        });
      }

      short.description = description.trim();
    }

    if (category !== undefined) {
      const categoryExists = await Category.exists({
        _id: category,
      });

      if (!categoryExists) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      short.category = category;
    }

    const newVideoFile = req.files?.video?.[0];
    const newThumbnailFile = req.files?.thumbnail?.[0];

    let oldVideoPublicId;
    let oldThumbnailPublicId;

    if (newVideoFile) {
      const videoUpload = await uploadToCloudinary(
        newVideoFile.buffer,
        "video",
        "youtube/shorts",
      );

      oldVideoPublicId = short.videoPublicId;

      short.videoUrl = videoUpload.secure_url;
      short.videoPublicId = videoUpload.public_id;
    }

    if (newThumbnailFile) {
      const thumbnailUpload = await uploadToCloudinary(
        newThumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );

      oldThumbnailPublicId = short.thumbnailPublicId;

      short.thumbnailUrl = thumbnailUpload.secure_url;
      short.thumbnailPublicId = thumbnailUpload.public_id;
    }

    await short.save();

    if (oldVideoPublicId) {
      await deleteFromCloudinary(oldVideoPublicId, "video");
    }

    if (oldThumbnailPublicId) {
      await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    res.status(200).json({
      message: "Short updated successfully.",
      short,
    });
  } catch (err) {
    console.error("Update short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID or category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update short.",
    });
  }
};

// ─── DELETE SHORT ──────────────────────────────────────────

export const deleteShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this short.",
      });
    }

    await deleteFromCloudinary(short.videoPublicId, "video");
    await deleteFromCloudinary(short.thumbnailPublicId, "image");

    await Short.findByIdAndDelete(short._id);

    res.status(200).json({
      message: "Short deleted successfully.",
    });
  } catch (err) {
    console.error("Delete short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete short.",
    });
  }
};
```

===============================================================================
FILE: controllers/subscriptionController.js
===============================================================================

```js
import { Subscription } from "../models/Subscription.js";
import User from "../models/User.js";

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

    res.status(200).json({
      subscriptions,
      total: subscriptions.length,
    });
  } catch (err) {
    console.error("Get my subscriptions error:", err);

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
```

===============================================================================
FILE: controllers/userController.js
===============================================================================

```js
import User, { getProfileFieldDefinitions, getProfileStatus } from "../models/User.js";

import { v2 as cloudinary } from "cloudinary";

const publicUser = (user) => ({
  ...user.toObject(),
  password: undefined,
  ...getProfileStatus(user),
});

export const logout = async (req, res) => {
  res.status(200).json({ message: "Signed out successfully." });
};

export const getMe = async (req, res) => {
  try {
    res.status(200).json(publicUser(req.user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const profileFields = getProfileFieldDefinitions();
    const updates = {};

    profileFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field.name)) {
        updates[field.name] = req.body[field.name];
      }
    });

    if (Object.keys(updates).length === 0 && profileFields.length > 0) {
      return res.status(400).json({ message: "No profile fields were provided." });
    }

    const candidate = new Map(
      profileFields.map((field) => [
        field.name,
        Object.prototype.hasOwnProperty.call(updates, field.name)
          ? updates[field.name]
          : req.user.get(field.name),
      ])
    );

    const missing = profileFields
      .filter((field) => {
        const value = candidate.get(field.name);
        return value === undefined || value === null ||
          (typeof value === "string" && value.trim() === "");
      })
      .map((field) => field.label);

    if (missing.length) {
      return res.status(400).json({
        message: `Please complete: ${missing.join(", ")}`,
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Profile updated successfully.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    if (req.user.profilePicPublicId) {
      await cloudinary.uploader.destroy(req.user.profilePicPublicId);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        profilePic: req.file.path,
        profilePicPublicId: req.file.filename,
      },
      { new: true }
    );

    res.status(200).json({
      message: "Profile picture updated.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
```

===============================================================================
FILE: controllers/videoController.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import { Video } from "../models/Video.js";
import { Category } from "../models/Category.js";

const uploadToCloudinary = (buffer, resourceType, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ─── CREATE VIDEO ───────────────────────────────────────────

export const createVideo = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required.",
      });
    }

    const categoryExists = await Category.exists({
      _id: category,
    });

    if (!categoryExists) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    if (!req.files?.video?.[0]) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    if (!req.files?.thumbnail?.[0]) {
      return res.status(400).json({
        message: "Thumbnail file is required.",
      });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail[0];

    const videoUpload = await uploadToCloudinary(
      videoFile.buffer,
      "video",
      "youtube/videos",
    );

    let thumbnailUpload;

    try {
      thumbnailUpload = await uploadToCloudinary(
        thumbnailFile.buffer,
        "image",
        "youtube/thumbnails",
      );
    } catch (error) {
      await deleteFromCloudinary(videoUpload.public_id, "video");
      throw error;
    }

    const video = await Video.create({
      title: title.trim(),
      description: description.trim(),

      videoUrl: videoUpload.secure_url,
      videoPublicId: videoUpload.public_id,

      thumbnailUrl: thumbnailUpload.secure_url,
      thumbnailPublicId: thumbnailUpload.public_id,

      owner: req.user._id,
      category,

      duration: videoUpload.duration || 0,
    });

    res.status(201).json({
      message: "Video uploaded successfully.",
      video,
    });
  } catch (err) {
    console.error("Create video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to upload video.",
    });
  }
};

// ─── GET ALL VIDEOS ─────────────────────────────────────────

export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find()
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description")
      .sort({ createdAt: -1 });

    res.status(200).json(videos);
  } catch (err) {
    console.error("Get videos error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch videos.",
    });
  }
};

// ─── GET SINGLE VIDEO ───────────────────────────────────────

export const getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description");

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    res.status(200).json(video);
  } catch (err) {
    console.error("Get video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch video.",
    });
  }
};

// ─── UPDATE VIDEO ───────────────────────────────────────────

export const updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (video.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this video.",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Title cannot be empty.",
        });
      }

      video.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty.",
        });
      }

      video.description = description.trim();
    }

    if (category !== undefined) {
      const categoryExists = await Category.exists({
        _id: category,
      });

      if (!categoryExists) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      video.category = category;
    }

    const newVideoFile = req.files?.video?.[0];
    const newThumbnailFile = req.files?.thumbnail?.[0];

    let oldVideoPublicId;
    let oldThumbnailPublicId;

    if (newVideoFile) {
      const videoUpload = await uploadToCloudinary(
        newVideoFile.buffer,
        "video",
        "youtube/videos",
      );

      oldVideoPublicId = video.videoPublicId;

      video.videoUrl = videoUpload.secure_url;
      video.videoPublicId = videoUpload.public_id;
      video.duration = videoUpload.duration || 0;
    }

    if (newThumbnailFile) {
      const thumbnailUpload = await uploadToCloudinary(
        newThumbnailFile.buffer,
        "image",
        "youtube/thumbnails",
      );

      oldThumbnailPublicId = video.thumbnailPublicId;

      video.thumbnailUrl = thumbnailUpload.secure_url;
      video.thumbnailPublicId = thumbnailUpload.public_id;
    }

    await video.save();

    if (oldVideoPublicId) {
      await deleteFromCloudinary(oldVideoPublicId, "video");
    }

    if (oldThumbnailPublicId) {
      await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    res.status(200).json({
      message: "Video updated successfully.",
      video,
    });
  } catch (err) {
    console.error("Update video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID or category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update video.",
    });
  }
};

// ─── DELETE VIDEO ───────────────────────────────────────────

export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (video.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this video.",
      });
    }

    await deleteFromCloudinary(video.videoPublicId, "video");
    await deleteFromCloudinary(video.thumbnailPublicId, "image");

    await Video.findByIdAndDelete(video._id);

    res.status(200).json({
      message: "Video deleted successfully.",
    });
  } catch (err) {
    console.error("Delete video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete video.",
    });
  }
};
```

===============================================================================
FILE: controllers/viewController.js
===============================================================================

```js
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
```

===============================================================================
FILE: controllers/watchLaterController.js
===============================================================================

```js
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
```

===============================================================================
FILE: index.js
===============================================================================

```js
import express from "express";
import mongoose from "mongoose";
import { clerkMiddleware } from "@clerk/express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import videoRoutes from "./routes/videoRoutes.js";
import shortRoutes from "./routes/shortRoutes.js";

import commentRoutes from "./routes/commentRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import viewRoutes from "./routes/viewRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import watchLaterRoutes from "./routes/watchLaterRoutes.js";
import playlistRoutes from "./routes/playlistRoutes.js";
import exploreRoutes from "./routes/exploreRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";

dotenv.config();

const app = express();

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false,
}));

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: "Too many requests. Please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
});

const sanitizeObject = (obj) => {
  if (obj && typeof obj === "object") {
    Object.keys(obj).forEach((key) => {
      if (key.startsWith("$") || key.includes(".")) {
        delete obj[key];
      } else {
        sanitizeObject(obj[key]);
      }
    });
  }
};

const mongoSanitize = (req, res, next) => {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  next();
};

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const authorizedParties = (
  process.env.CLERK_AUTHORIZED_PARTIES ||
  process.env.CLIENT_URL ||
  "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(clerkMiddleware({ authorizedParties }));

app.use(mongoSanitize);

app.use("/api/auth", generalLimiter, userRoutes);
app.use("/api/admin", generalLimiter, adminRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/shorts", generalLimiter, shortRoutes);
app.use("/api/comments", generalLimiter, commentRoutes);
app.use("/api/likes", generalLimiter, likeRoutes);
app.use("/api/views", generalLimiter, viewRoutes);
app.use("/api/search", generalLimiter, searchRoutes);
app.use("/api/watch-later", generalLimiter, watchLaterRoutes);
app.use("/api/playlists", generalLimiter, playlistRoutes);
app.use("/api/explore", generalLimiter, exploreRoutes);
app.use("/api/subscriptions", generalLimiter, subscriptionRoutes);
app.use("/api/history", generalLimiter, historyRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running",
    authProvider: "clerk",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong.",
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
```

===============================================================================
FILE: middleware/adminOnly.js
===============================================================================

```js
const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Not authorized. Please sign in.",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required.",
    });
  }

  next();
};

export default adminOnly;
```

===============================================================================
FILE: middleware/auth.js
===============================================================================

```js
import { clerkClient, getAuth } from "@clerk/express";

import User from "../models/User.js";

const getPrimaryEmail = (clerkUser) => {
  const primary = clerkUser.emailAddresses.find(
    (email) => email.id === clerkUser.primaryEmailAddressId
  );
  return (primary || clerkUser.emailAddresses[0])?.emailAddress?.toLowerCase();
};

const findOrCreateClerkUser = async (clerkId) => {
  const clerkUser = await clerkClient.users.getUser(clerkId);
  const email = getPrimaryEmail(clerkUser);

  if (!email) {
    throw new Error("The Clerk account did not provide an email address.");
  }

  const name = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ")
    .trim() || clerkUser.username || email.split("@")[0];

  const identity = {
    clerkId,
    name,
    email,
    emailVerified: true,
    imageUrl: clerkUser.imageUrl || "",
  };

  const existingByEmail = await User.findOne({ email });
  if (existingByEmail) {
    return User.findByIdAndUpdate(
      existingByEmail._id,
      {
        $set: identity,
        $addToSet: { authMethods: "clerk" },
      },
      { new: true, runValidators: false }
    );
  }

  return User.findOneAndUpdate(
    { clerkId },
    {
      $setOnInsert: identity,
      $addToSet: { authMethods: "clerk" },
    },
    {
      upsert: true,
      new: true,
      runValidators: false,
      setDefaultsOnInsert: true,
    }
  );
};

const auth = async (req, res, next) => {
  try {
    let user = null;

    const clerkAuth = getAuth(req);
    if (clerkAuth.isAuthenticated && clerkAuth.userId) {
      user = await User.findOne({ clerkId: clerkAuth.userId });
      if (!user) user = await findOrCreateClerkUser(clerkAuth.userId);
    }

    

    if (!user) {
      return res.status(401).json({ message: "Not authorized. Please sign in." });
    }

    if (user.isBanned) {
      return res.status(403).json({ message: "Your account has been banned." });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Authentication error:", err);
    return res.status(500).json({
      message: err.message || "Authentication failed.",
    });
  }
};

export default auth;
```

===============================================================================
FILE: middleware/upload.js
===============================================================================

```js
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploads",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 500, height: 500, crop: "limit" }],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
```

===============================================================================
FILE: middleware/videoUpload.js
===============================================================================

```js
import multer from "multer";

const storage = multer.memoryStorage();

const videoUpload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024, // 500 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "video") {
      if (file.mimetype.startsWith("video/")) {
        return cb(null, true);
      }

      return cb(new Error("Only video files are allowed for video."));
    }

    if (file.fieldname === "thumbnail") {
      if (file.mimetype.startsWith("image/")) {
        return cb(null, true);
      }

      return cb(new Error("Only image files are allowed for thumbnail."));
    }

    cb(new Error("Unexpected file field."));
  },
});

export default videoUpload;
```

===============================================================================
FILE: models/Category.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: [true, "Category slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export const Category = mongoose.model("Category", categorySchema);
```

===============================================================================
FILE: models/Comment.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true, // Every comment must have an author
    },
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      // Optional: Used if the comment is on a standard video
    },
    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      // Optional: Used if the comment is on a short
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  },
);

export const Comment = mongoose.model("Comment", commentSchema);
```

===============================================================================
FILE: models/History.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const historySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      default: null,
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// A user can have only one history entry for a particular video.
historySchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true, $ne: null },
    },
  },
);

// A user can have only one history entry for a particular short.
historySchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true, $ne: null },
    },
  },
);

export const History = mongoose.model("History", historySchema);
```

===============================================================================
FILE: models/Like.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const likeSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
    },
  },
  {
    timestamps: true,
  },
);

// Prevent the same user from liking the same video multiple times
likeSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent the same user from liking the same short multiple times
likeSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const Like = mongoose.model("Like", likeSchema);
```

===============================================================================
FILE: models/Playlist.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Playlist name is required"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    shorts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Short",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Playlist = mongoose.model("Playlist", playlistSchema);

export default Playlist;
```

===============================================================================
FILE: models/Short.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const shortSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    videoUrl: {
      type: String,
      required: [true, "Video URL is required"],
    },
    videoPublicId: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: [true, "Thumbnail URL is required"],
    },
    thumbnailPublicId: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    // Notice: duration is omitted here as per your schema design
  },
  {
    timestamps: true,
  },
);

export const Short = mongoose.model("Short", shortSchema);
```

===============================================================================
FILE: models/Subscription.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
  {
    subscriber: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    channel: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// One user can subscribe to a channel only once
subscriptionSchema.index({ subscriber: 1, channel: 1 }, { unique: true });

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
```

===============================================================================
FILE: models/User.js
===============================================================================

```js
import mongoose from "mongoose";

const SYSTEM_PROFILE_PATHS = new Set([
  "_id",
  "__v",
  "clerkId",
  "password",
  "authMethods",
  "name",
  "email",
  "emailVerified",
  "imageUrl",
  "role",
  "isBanned",
  "profilePic",
  "profilePicPublicId",
  "createdAt",
  "updatedAt",
]);

const humanize = (value) => value
  .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
  .replace(/[_-]+/g, " ")
  .replace(/^./, (letter) => letter.toUpperCase());

const inputTypeFor = (path, schemaType) => {
  if (schemaType.enumValues?.length) return "select";
  if (/phone|mobile/i.test(path)) return "tel";
  if (/date|birth/i.test(path)) return "date";
  if (schemaType.instance === "Number") return "number";
  if (schemaType.instance === "Boolean") return "checkbox";
  if (schemaType.instance === "Date") return "date";
  return schemaType.options.formType || "text";
};

const isEmpty = (value) => (
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "")
);

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
      trim: true,
    },
    
    authMethods: [{
      type: String,
      enum: ["traditional", "clerk"],
    }],
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    "phone": {
      type: String,
      trim: true,
      default: "",
      profileRequired: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isBanned: {
      type: Boolean,
      default: false,
    },
    profilePic: {
      type: String,
      default: "",
    },
    profilePicPublicId: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export const getProfileFieldDefinitions = () => {
  const fields = [];

  userSchema.eachPath((path, schemaType) => {
    if (SYSTEM_PROFILE_PATHS.has(path) || path.startsWith("_")) return;

    const required = Boolean(
      schemaType.options.profileRequired ||
      schemaType.options.required ||
      schemaType.isRequired
    );

    if (!required) return;

    fields.push({
      name: path,
      label: schemaType.options.label || humanize(path),
      type: inputTypeFor(path, schemaType),
      required: true,
      options: schemaType.enumValues || [],
    });
  });

  return fields;
};

export const getProfileStatus = (user) => {
  const profileFields = getProfileFieldDefinitions().map((field) => ({
    ...field,
    value: user.get(field.name) ?? "",
  }));

  const missingProfileFields = profileFields
    .filter((field) => isEmpty(field.value))
    .map((field) => field.name);

  return {
    profileComplete: missingProfileFields.length === 0,
    missingProfileFields,
    profileFields,
  };
};

const User = mongoose.model("User", userSchema);
export default User;
```

===============================================================================
FILE: models/Video.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const videoSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true, // Indexed for better search performance
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    videoUrl: {
      type: String, // Cloudinary or AWS S3 URL
      required: [true, "Video URL is required"],
    },
    videoPublicId: {
      type: String, // Required for deleting/updating the file on the cloud
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: [true, "Thumbnail URL is required"],
    },
    thumbnailPublicId: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User", // Assuming your user model is named "User"
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // Usually stored in seconds
      required: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

export const Video = mongoose.model("Video", videoSchema);
```

===============================================================================
FILE: models/WatchLater.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const watchLaterSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate videos in Watch Later
watchLaterSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent duplicate shorts in Watch Later
watchLaterSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const WatchLater = mongoose.model("WatchLater", watchLaterSchema);
```

===============================================================================
FILE: package.json
===============================================================================

```json
{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "dependencies": {
    "@clerk/express": "^2.1.58",
    "cloudinary": "^1.41.3",
    "cookie-parser": "^1.4.7",
    "cors": "^2.8.6",
    "dotenv": "^17.4.2",
    "express": "^5.2.1",
    "express-rate-limit": "^8.6.2",
    "helmet": "^8.3.0",
    "mongoose": "^9.9.3",
    "multer": "^2.2.0",
    "multer-storage-cloudinary": "^4.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```

===============================================================================
FILE: routes/adminRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import {
  getUsers,
  toggleBanUser,
  changeUserRole,
 
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", auth, getUsers);

router.put("/users/:id/ban", auth, toggleBanUser);
router.put("/users/:id/role", auth, changeUserRole);

export default router;
```

===============================================================================
FILE: routes/commentRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  createVideoComment,
  getVideoComments,
  createShortComment,
  getShortComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

// Video comments
router.post("/videos/:videoId", auth, createVideoComment);
router.get("/videos/:videoId", getVideoComments);

// Short comments
router.post("/shorts/:shortId", auth, createShortComment);
router.get("/shorts/:shortId", getShortComments);

// Comment CRUD
router.put("/:id", auth, updateComment);
router.delete("/:id", auth, deleteComment);

export default router;
```

===============================================================================
FILE: routes/exploreRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import adminOnly from "../middleware/adminOnly.js";
import {
  getCategories,
  getCategoryContent,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/exploreController.js";

const router = express.Router();

// Public Explore endpoints
router.get("/categories", getCategories);
router.get("/categories/:slug", getCategoryContent);

// Category management
// Protect these with auth for now.
// Later these can additionally be restricted to admins.
router.post("/categories", auth,adminOnly, createCategory);
router.put("/categories/:id", auth,adminOnly, updateCategory);
router.delete("/categories/:id", auth,adminOnly, deleteCategory);

export default router;
```

===============================================================================
FILE: routes/historyRoutes.js
===============================================================================

```js
import express from "express";

import {
  addVideoToHistory,
  addShortToHistory,
  getHistory,
  removeVideoFromHistory,
  removeShortFromHistory,
  clearHistory,
} from "../controllers/historyController.js";
import auth from "../middleware/auth.js";


const router = express.Router();

// Get current user's watch history
router.get("/", auth, getHistory);

// Add watched video
router.post("/videos/:videoId", auth, addVideoToHistory);

// Add watched short
router.post("/shorts/:shortId", auth, addShortToHistory);

// Remove one video
router.delete("/videos/:videoId", auth, removeVideoFromHistory);

// Remove one short
router.delete("/shorts/:shortId", auth, removeShortFromHistory);

// Clear entire history
router.delete("/", auth, clearHistory);

export default router;
```

===============================================================================
FILE: routes/likeRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  likeVideo,
  unlikeVideo,
  likeShort,
  unlikeShort,
  getVideoLikeStatus,
  getShortLikeStatus,
} from "../controllers/likeController.js";

const router = express.Router();

// Videos
router.post("/videos/:videoId", auth, likeVideo);
router.delete("/videos/:videoId", auth, unlikeVideo);
router.get("/videos/:videoId", auth, getVideoLikeStatus);

// Shorts
router.post("/shorts/:shortId", auth, likeShort);
router.delete("/shorts/:shortId", auth, unlikeShort);
router.get("/shorts/:shortId", auth, getShortLikeStatus);

export default router;
```

===============================================================================
FILE: routes/playlistRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  createPlaylist,
  getMyPlaylists,
  getPlaylist,
  updatePlaylist,
  deletePlaylist,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
  addShortToPlaylist,
  removeShortFromPlaylist,
} from "../controllers/playlistController.js";

const router = express.Router();

// Playlist CRUD
router.post("/", auth, createPlaylist);
router.get("/", auth, getMyPlaylists);
router.get("/:id", auth, getPlaylist);
router.put("/:id", auth, updatePlaylist);
router.delete("/:id", auth, deletePlaylist);

// Videos
router.post("/:id/videos/:videoId", auth, addVideoToPlaylist);
router.delete("/:id/videos/:videoId", auth, removeVideoFromPlaylist);

// Shorts
router.post("/:id/shorts/:shortId", auth, addShortToPlaylist);
router.delete("/:id/shorts/:shortId", auth, removeShortFromPlaylist);

export default router;
```

===============================================================================
FILE: routes/searchRoutes.js
===============================================================================

```js
import express from "express";

import { searchContent } from "../controllers/searchController.js";

const router = express.Router();

router.get("/", searchContent);

export default router;
```

===============================================================================
FILE: routes/shortRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createShort,
  getShorts,
  getShort,
  updateShort,
  deleteShort,
} from "../controllers/shortController.js";

const router = express.Router();

// Public
router.get("/", getShorts);
router.get("/:id", getShort);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createShort,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateShort,
);

router.delete("/:id", auth, deleteShort);

export default router;
```

===============================================================================
FILE: routes/subscriptionRoutes.js
===============================================================================

```js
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
```

===============================================================================
FILE: routes/userRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import {
  
  logout,
  getMe,
  updateProfile,
  uploadProfilePic,
} from "../controllers/userController.js";
import upload from "../middleware/upload.js";

const router = express.Router();


router.post("/logout", logout);
router.get("/me", auth, getMe);
router.put("/profile", auth, updateProfile);
router.put("/profile-pic", auth, upload.single("profilePic"), uploadProfilePic);

export default router;
```

===============================================================================
FILE: routes/videoRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createVideo,
  getVideos,
  getVideo,
  updateVideo,
  deleteVideo,
} from "../controllers/videoController.js";

const router = express.Router();

// Public
router.get("/", getVideos);
router.get("/:id", getVideo);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createVideo,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateVideo,
);

router.delete("/:id", auth, deleteVideo);

export default router;
```

===============================================================================
FILE: routes/viewRoutes.js
===============================================================================

```js
import express from "express";

import {
  incrementVideoView,
  incrementShortView,
} from "../controllers/viewController.js";

const router = express.Router();

router.post("/videos/:videoId", incrementVideoView);
router.post("/shorts/:shortId", incrementShortView);

export default router;
```

===============================================================================
FILE: routes/watchLaterRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  addVideoToWatchLater,
  removeVideoFromWatchLater,
  addShortToWatchLater,
  removeShortFromWatchLater,
  getWatchLater,
} from "../controllers/watchLaterController.js";

const router = express.Router();

// Get current user's Watch Later
router.get("/", auth, getWatchLater);

// Videos
router.post("/videos/:videoId", auth, addVideoToWatchLater);
router.delete("/videos/:videoId", auth, removeVideoFromWatchLater);

// Shorts
router.post("/shorts/:shortId", auth, addShortToWatchLater);
router.delete("/shorts/:shortId", auth, removeShortFromWatchLater);

export default router;
```

===============================================================================
FILE: scripts/assignDefaultCategory.js
===============================================================================

```js
import mongoose from "mongoose";
import dotenv from "dotenv";

import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

dotenv.config();

const DEFAULT_CATEGORY = {
  name: "General",
  slug: "general",
  description: "General video content",
};

const assignDefaultCategory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    let category = await Category.findOne({
      slug: DEFAULT_CATEGORY.slug,
    });

    if (!category) {
      category = await Category.create(DEFAULT_CATEGORY);
      console.log(`Created category: ${category.name}`);
    } else {
      console.log(`Using existing category: ${category.name}`);
    }

    const videoResult = await Video.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    const shortResult = await Short.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    console.log(`Videos updated: ${videoResult.modifiedCount}`);

    console.log(`Shorts updated: ${shortResult.modifiedCount}`);

    console.log("Category migration completed.");
  } catch (err) {
    console.error("Category migration failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

assignDefaultCategory();
```

-------------------------------------------------------------------------------

Generated by ctx

Total Files: 44
