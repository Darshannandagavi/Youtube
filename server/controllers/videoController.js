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
